import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { 
  Brain, 
  Target, 
  Activity, 
  Gauge, 
  RefreshCw,
  HelpCircle,
  Bot,
  Send,
  User,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ClipboardCheck,
  Mic,
  Volume2,
  VolumeX,
  Lightbulb,
  BookOpen,
  GraduationCap,
  Star,
  Rocket,
  Play,
  Pause,
  CheckCircle,
  Search,
  Filter,
  ArrowRight,
  ArrowLeft,
  MessageSquare,
  FileText,
  Video,
  Headphones,
  Download,
  Share2,
  Clock,
  Calendar,
  Target as TargetIcon,
  Book,
  Users,
  Trophy,
  Medal,
  Crown
} from 'lucide-react';
import { generateFAQs, getChatResponse, speechToText, textToSpeech } from '../utils/openai';
import { useGameStore } from '../store/useGameStore';
import { RewardPopup } from '../components/GameElements';
import RecordRTC from 'recordrtc';
import WaveSurfer from 'wavesurfer.js';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen: boolean;
}

export function AILessonPlan2Page() {
  const navigate = useNavigate();
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [isGeneratingFAQs, setIsGeneratingFAQs] = useState(false);
  const [showFAQs, setShowFAQs] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [currentTopic, setCurrentTopic] = useState<{
    subject: string;
    topic: string;
    description: string;
  } | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [studyStartTime, setStudyStartTime] = useState<number | null>(null);
  const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  const { addXP, addCoins, dailyStreak } = useGameStore();

  // Voice chat states
  const [recordingState, setRecordingState] = useState<'idle' | 'recording' | 'processing'>('idle');
  const [recorder, setRecorder] = useState<RecordRTC | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const waveformRef = useRef<WaveSurfer>();
  const waveformContainerRef = useRef<HTMLDivElement>(null);

  // Study metrics
  const [studyMetrics, setStudyMetrics] = useState({
    timeSpent: 0,
    questionsAnswered: 0,
    conceptsCovered: 0,
    focusScore: 85
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setStudyMetrics(prev => ({
        ...prev,
        timeSpent: prev.timeSpent + 1,
        focusScore: Math.min(100, prev.focusScore + (Math.random() > 0.5 ? 1 : -1))
      }));
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const topicData = localStorage.getItem('currentLearningTopic');
    if (topicData) {
      setCurrentTopic(JSON.parse(topicData));
    }

    // Initialize WaveSurfer
    if (waveformContainerRef.current && !waveformRef.current) {
      waveformRef.current = WaveSurfer.create({
        container: waveformContainerRef.current,
        waveColor: '#4F46E5',
        progressColor: '#818CF8',
        cursorColor: '#4F46E5',
        barWidth: 2,
        barGap: 3,
        height: 50,
        cursorWidth: 0,
        interact: false,
        normalize: true,
        responsive: true
      });
    }

    return () => {
      if (waveformRef.current) {
        waveformRef.current.destroy();
        waveformRef.current = undefined;
      }
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const startRecording = async () => {
    try {
      // Stop any ongoing audio playback
      await textToSpeech('');
      
      // If already recording, stop it
      if (recordingState === 'recording') {
        stopRecording();
        return;
      }
      
      // If processing, do nothing
      if (recordingState === 'processing') {
        return;
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const newRecorder = new RecordRTC(stream, {
        type: 'audio',
        mimeType: 'audio/webm',
        recorderType: RecordRTC.StereoAudioRecorder,
        numberOfAudioChannels: 1,
        desiredSampRate: 16000,
        timeSlice: 100, // Update visualization every 100ms
        ondataavailable: (blob) => {
          if (waveformRef.current) {
            waveformRef.current.loadBlob(blob);
          }
        }
      });
      
      newRecorder.startRecording();
      setRecorder(newRecorder);
      setRecordingState('recording');

      // Start visualizing audio
      if (waveformRef.current) {
        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        source.connect(analyser);
        // Update waveform visualization
        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const updateWaveform = () => {
          if (recordingState === 'recording') {
            analyser.getByteTimeDomainData(dataArray);
            waveformRef.current?.loadDecodedBuffer(dataArray);
            requestAnimationFrame(updateWaveform);
          }
        };
        updateWaveform();
      }
    } catch (error) {
      console.error('Error starting recording:', error);
      setChatMessages(prev => [...prev, {
        id: Date.now().toString(),
        type: 'bot',
        content: 'Failed to start recording. Please check your microphone permissions.',
        timestamp: new Date()
      }]);
    }
  };

  const stopRecording = async () => {
    if (!recorder) return;
    setRecordingState('processing');

    recorder.stopRecording(async () => {
      const blob = await recorder.getBlob();
      const audioFile = new File([blob], 'audio.webm', { type: 'audio/webm' });
      
      try {
        const transcription = await speechToText(audioFile);
        
        if (transcription) {
          const newUserMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            content: transcription,
            timestamp: new Date()
          };

          setChatMessages(prev => [...prev, newUserMessage]);
          
          setIsTyping(true);
          const response = await getChatResponse(
            [...chatHistory, { role: 'user', content: transcription }],
            currentTopic?.subject || '',
            currentTopic?.topic || ''
          );

          const botResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: 'bot',
            content: response,
            timestamp: new Date()
          };

          setChatMessages(prev => [...prev, botResponse]);
          setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);

          if (audioEnabled) {
            await textToSpeech(response);
          }
        }
      } catch (error) {
        console.error('Error processing voice:', error);
        setChatMessages(prev => [...prev, {
          id: Date.now().toString(),
          type: 'bot',
          content: 'Sorry, I had trouble processing your voice. Please try again or type your message.',
          timestamp: new Date()
        }]);
      } finally {
        // Clean up media stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
        }
        
        setRecordingState('idle');
        setRecorder(null);
        setIsTyping(false);
      }
    });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Stop any ongoing audio playback
    await textToSpeech('');

    const newUserMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsTyping(true);

    const updatedHistory = [
      ...chatHistory,
      { role: 'user', content: inputMessage }
    ];
    setChatHistory(updatedHistory);

    try {
      const response = await getChatResponse(
        updatedHistory,
        currentTopic?.subject || '',
        currentTopic?.topic || ''
      );

      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, botResponse]);
      setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);

      if (audioEnabled) {
        await textToSpeech(response);
      }
    } catch (error) {
      console.error('Error getting chat response:', error);
      setChatMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  const generateTopicSpecificFAQs = async (topic: { subject: string; topic: string }) => {
    setIsGeneratingFAQs(true);
    try {
      const newFAQs = await generateFAQs(topic.subject, topic.topic);
      setFaqs(newFAQs);
    } catch (error) {
      console.error('Error generating FAQs:', error);
    } finally {
      setIsGeneratingFAQs(false);
    }
  };

  const toggleFAQ = (id: string) => {
    setFaqs(prev => prev.map(faq => 
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
    ));
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-2rem)] gap-4">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          {/* Chat Header */}
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-[#094d88]/5 to-[#10ac8b]/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#094d88] to-[#10ac8b] text-white rounded-xl flex items-center justify-center shadow-lg">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">{currentTopic?.topic || 'AI Learning Assistant'}</h2>
                  <p className="text-gray-600">{currentTopic?.subject}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <button
                  onClick={toggleAudio}
                  className={`p-2 rounded-lg transition-colors ${
                    audioEnabled 
                      ? 'bg-[#094d88] text-white hover:bg-[#10ac8b]'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {audioEnabled ? (
                    <Volume2 className="w-5 h-5" />
                  ) : (
                    <VolumeX className="w-5 h-5" />
                  )}
                </button>
                
                <button
                  onClick={() => navigate('/test2')}
                  className="flex items-center gap-2 px-4 py-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors"
                >
                  <Target className="w-4 h-4" />
                  <span>Take Topic Test</span>
                </button>
              </div>
            </div>

            {/* Study Metrics */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-2 text-[#094d88] mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">Study Time</span>
                </div>
                <div className="text-2xl font-bold">{studyMetrics.timeSpent}m</div>
                <div className="text-sm text-gray-600">This session</div>
              </div>

              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-2 text-[#094d88] mb-2">
                  <MessageSquare className="w-4 h-4" />
                  <span className="font-medium">Questions</span>
                </div>
                <div className="text-2xl font-bold">{studyMetrics.questionsAnswered}</div>
                <div className="text-sm text-gray-600">Answered</div>
              </div>

              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-2 text-[#094d88] mb-2">
                  <BookOpen className="w-4 h-4" />
                  <span className="font-medium">Concepts</span>
                </div>
                <div className="text-2xl font-bold">{studyMetrics.conceptsCovered}</div>
                <div className="text-sm text-gray-600">Covered</div>
              </div>

              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center gap-2 text-[#094d88] mb-2">
                  <Target className="w-4 h-4" />
                  <span className="font-medium">Focus Score</span>
                </div>
                <div className="text-2xl font-bold">{studyMetrics.focusScore}%</div>
                <div className="text-sm text-gray-600">Current level</div>
              </div>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {chatMessages.map(message => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} gap-4 group`}
              >
                {message.type === 'bot' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-[#094d88] to-[#10ac8b] text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <Bot className="w-5 h-5" />
                  </div>
                )}
                <div 
                  className={`relative max-w-[85%] p-6 rounded-2xl shadow-sm transition-all duration-200 group-hover:shadow-md ${
                    message.type === 'user'
                      ? 'bg-[#094d88] text-white ml-12'
                      : 'bg-white border border-gray-100 text-gray-900 mr-12'
                  }`}
                >
                  <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  {message.type === 'bot' && (
                    <div className="absolute -left-2 top-4 w-4 h-4 bg-white border-l border-t border-gray-100 transform -rotate-45" />
                  )}
                  {message.type === 'user' && (
                    <div className="absolute -right-2 top-4 w-4 h-4 bg-[#094d88] transform -rotate-45" />
                  )}
                </div>
                {message.type === 'user' && (
                  <div className="w-10 h-10 bg-[#094d88] text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                    <User className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#094d88] to-[#10ac8b] text-white rounded-xl flex items-center justify-center shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm relative">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#094d88] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-[#094d88] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-[#094d88] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <div className="absolute -left-2 top-4 w-4 h-4 bg-white border-l border-t border-gray-100 transform -rotate-45" />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-gray-200 bg-white">
            <div className="max-w-4xl mx-auto">
              <div className="relative flex items-center gap-4">
                {/* Voice Recording Button */}
                <div className="relative">
                  <button
                    onClick={startRecording}
                    disabled={recordingState === 'processing'}
                    className={`p-4 rounded-xl transition-all ${
                      recordingState === 'recording' 
                        ? 'bg-red-600 text-white hover:bg-red-700 animate-pulse'
                        : recordingState === 'processing'
                        ? 'bg-gray-100 cursor-not-allowed'
                        : 'bg-[#094d88] text-white hover:bg-[#10ac8b]'
                    }`}
                  >
                    {recordingState === 'processing' ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Mic className="w-5 h-5" />
                    )}
                  </button>

                  {/* Voice Visualization */}
                  {recordingState === 'recording' && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 bg-white rounded-xl shadow-lg p-4 w-64">
                      <div ref={waveformContainerRef} className="w-full h-12" />
                      <div className="text-center text-sm text-gray-600 mt-2">
                        Recording... Click again to stop
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask anything about your studies..."
                    className="w-full pl-6 pr-12 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50 focus:bg-white transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-[#094d88] text-white rounded-lg hover:bg-[#10ac8b] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Sidebar */}
        <div className="w-96 flex flex-col bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <div className="p-6 bg-gradient-to-r from-[#094d88] to-[#10ac8b] text-white">
            <button
              onClick={() => setShowFAQs(!showFAQs)}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold">Smart Questions</h3>
              </div>
              {showFAQs ? (
                <ChevronUp className="w-5 h-5" />
              ) : (
                <ChevronDown className="w-5 h-5" />
              )}
            </button>
          </div>

          {showFAQs && (
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-4">
                {faqs.map(faq => (
                  <div
                    key={faq.id}
                    className="group"
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full text-left"
                    >
                      <div className={`p-6 rounded-xl transition-all duration-200 ${
                        faq.isOpen 
                          ? 'bg-[#094d88] text-white shadow-md' 
                          : 'bg-white hover:bg-[#10ac8b]/10'
                      }`}>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              faq.isOpen
                                ? 'bg-white/10 text-white'
                                : 'bg-[#094d88]/10 text-[#094d88]'
                            }`}>
                              {faq.isOpen ? (
                                <Lightbulb className="w-5 h-5" />
                              ) : (
                                <HelpCircle className="w-5 h-5" />
                              )}
                            </div>
                            <span className="font-medium">{faq.question}</span>
                          </div>
                          <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${
                            faq.isOpen ? 'rotate-180 text-white' : 'text-gray-400'
                          }`} />
                        </div>
                        
                        {faq.isOpen && (
                          <div className="mt-4 pl-13 text-white/90 leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                ))}

                {isGeneratingFAQs ? (
                  <div className="flex items-center justify-center p-8">
                    <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 border-4 border-[#094d88]/20 border-t-[#094d88] rounded-full animate-spin" />
                        <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-[#094d88]" />
                      </div>
                      <p className="text-sm text-gray-600">Generating new questions...</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => generateTopicSpecificFAQs(currentTopic!)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#094d88]/5 text-[#094d88] rounded-xl hover:bg-[#094d88]/10 transition-all font-medium group"
                  >
                    <RefreshCw className={`w-4 h-4 ${isGeneratingFAQs ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                    <span>Refresh Questions</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Learning Stats */}
          <div className="p-6 bg-[#094d88]/5 border-t border-[#094d88]/10">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <Star className="w-4 h-4 text-[#10ac8b]" />
                  <span>Progress</span>
                </div>
                <div className="text-lg font-semibold text-[#094d88]">85%</div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <Rocket className="w-4 h-4 text-[#094d88]" />
                  <span>Mastery</span>
                </div>
                <div className="text-lg font-semibold text-[#10ac8b]">Level 4</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Audio Element for TTS */}
      <audio ref={audioRef} className="hidden" />

      {/* Reward Popup */}
      {showReward && (
        <RewardPopup
          reward={showReward}
          onClose={() => setShowReward(null)}
        />
      )}
    </DashboardLayout>
  );
}