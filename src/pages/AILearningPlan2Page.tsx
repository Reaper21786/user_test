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
  Rocket
} from 'lucide-react';
import { generateFAQs, getChatResponse, speechToText, textToSpeech } from '../utils/openai';
import { useGameStore } from '../store/useGameStore';
import { RewardPopup } from '../components/GameElements';
import RecordRTC from 'recordrtc';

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

export function AILearningPlan2Page() {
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
  const [isRecording, setIsRecording] = useState(false);
  const [recorder, setRecorder] = useState<RecordRTC | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false); // Start with audio disabled
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const topicData = localStorage.getItem('currentLearningTopic');
    if (topicData) {
      const parsedTopic = JSON.parse(topicData);
      setCurrentTopic(parsedTopic);
      
      getChatResponse([], parsedTopic.subject, parsedTopic.topic).then(response => {
        setChatMessages([{
          id: '1',
          type: 'bot',
          content: response,
          timestamp: new Date()
        }]);
        setChatHistory([{ role: 'assistant', content: response }]);
      });

      generateTopicSpecificFAQs(parsedTopic);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    setStudyStartTime(Date.now());

    return () => {
      if (studyStartTime) {
        const duration = (Date.now() - studyStartTime) / 1000 / 60;
        let xpReward = Math.floor(duration) * 5;
        let coinReward = Math.floor(duration) * 2;
        const streakMultiplier = 1 + (dailyStreak * 0.1);
        xpReward = Math.round(xpReward * streakMultiplier);
        coinReward = Math.round(coinReward * streakMultiplier);
        addXP(xpReward);
        addCoins(coinReward);
        setShowReward({
          xp: xpReward,
          coins: coinReward,
          message: `Study session completed! ${Math.round(duration)} minutes`
        });
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const newRecorder = new RecordRTC(stream, {
        type: 'audio',
        mimeType: 'audio/webm',
        recorderType: RecordRTC.StereoAudioRecorder
      });
      
      newRecorder.startRecording();
      setRecorder(newRecorder);
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = async () => {
    if (!recorder) return;

    recorder.stopRecording(async () => {
      const blob = await recorder.getBlob();
      const audioFile = new File([blob], 'audio.webm', { type: 'audio/webm' });
      
      try {
        setIsTyping(true);
        const transcription = await speechToText(audioFile);
        
        if (transcription) {
          const newUserMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            content: transcription,
            timestamp: new Date()
          };

          setChatMessages(prev => [...prev, newUserMessage]);
          
          const updatedHistory = [
            ...chatHistory,
            { role: 'user', content: transcription }
          ];
          setChatHistory(updatedHistory);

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
        }
      } catch (error) {
        console.error('Error processing voice:', error);
      } finally {
        setIsTyping(false);
        setIsRecording(false);
        setRecorder(null);
      }
    });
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

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || !currentTopic) return;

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
        currentTopic.subject,
        currentTopic.topic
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

  const handleStartTest = () => {
    if (!currentTopic) return;
    
    localStorage.setItem('currentTestContext', JSON.stringify({
      subject: currentTopic.subject,
      topic: currentTopic.topic,
      description: currentTopic.description,
      timestamp: new Date().toISOString()
    }));

    navigate('/test2');
  };

  return (
    <>
      <DashboardLayout>
        <div className="flex h-[calc(100vh-2rem)] gap-6">
          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-indigo-500/5 to-purple-500/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Brain className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-gray-900">{currentTopic?.topic || 'AI Learning Assistant'}</h2>
                    <p className="text-sm text-gray-600">{currentTopic?.subject}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <button
                    onClick={toggleAudio}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {audioEnabled ? (
                      <Volume2 className="w-5 h-5 text-indigo-600" />
                    ) : (
                      <VolumeX className="w-5 h-5 text-gray-400" />
                    )}
                  </button>
                  
                  <button
                    onClick={handleStartTest}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-sm hover:shadow-md"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Take Topic Test</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-indigo-50/20 to-transparent">
              {chatMessages.map(message => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} gap-3 group`}
                >
                  {message.type === 'bot' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}
                  <div 
                    className={`relative max-w-[85%] p-4 rounded-2xl shadow-sm transition-all duration-200 group-hover:shadow-md ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white ml-12'
                        : 'bg-white border border-gray-100 text-gray-900 mr-12'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
                    {message.type === 'bot' && (
                      <div className="absolute -left-1 top-4 w-2 h-2 bg-white border-l border-t border-gray-100 transform rotate-45" />
                    )}
                    {message.type === 'user' && (
                      <div className="absolute -right-1 top-4 w-2 h-2 bg-indigo-600 transform rotate-45" />
                    )}
                  </div>
                  {message.type === 'user' && (
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-500 text-white rounded-lg flex items-center justify-center shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm relative">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <div className="absolute -left-1 top-4 w-2 h-2 bg-white border-l border-t border-gray-100 transform rotate-45" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-200 bg-white">
              <div className="max-w-4xl mx-auto">
                <div className="relative flex items-center gap-2">
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`p-2 rounded-lg transition-colors ${
                      isRecording 
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask anything about your studies..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 focus:bg-white transition-all"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-indigo-600 disabled:hover:to-indigo-700"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Sidebar */}
          <div className="w-80 flex flex-col bg-gradient-to-b from-indigo-50 to-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
              <button
                onClick={() => setShowFAQs(!showFAQs)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-semibold">Smart Questions</h3>
                </div>
                {showFAQs ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
            </div>

            {showFAQs && (
              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
                {faqs.map(faq => (
                  <div
                    key={faq.id}
                    className="group"
                  >
                    <button
                      onClick={() => toggleFAQ(faq.id)}
                      className="w-full text-left"
                    >
                      <div className={`p-4 rounded-xl transition-all duration-200 ${
                        faq.isOpen 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md' 
                          : 'bg-white hover:bg-indigo-50'
                      }`}>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              faq.isOpen
                                ? 'bg-white/10 text-white'
                                : 'bg-indigo-50 text-indigo-600'
                            }`}>
                              {faq.isOpen ? (
                                <Lightbulb className="w-4 h-4" />
                              ) : (
                                <HelpCircle className="w-4 h-4" />
                              )}
                            </div>
                            <span className={`font-medium ${
                              faq.isOpen ? 'text-white' : 'text-gray-900'
                            }`}>
                              {faq.question}
                            </span>
                          </div>
                          <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${
                            faq.isOpen ? 'rotate-180 text-white' : 'text-gray-400'
                          }`} />
                        </div>
                        
                        {faq.isOpen && (
                          <div className="mt-4 pl-11 text-white/90 text-sm leading-relaxed">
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
                        <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                        <Sparkles className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-indigo-600" />
                      </div>
                      <p className="text-sm text-gray-600">Generating new questions...</p>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => generateTopicSpecificFAQs(currentTopic!)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition-all font-medium group"
                  >
                    <RefreshCw className={`w-4 h-4 ${isGeneratingFAQs ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} />
                    <span>Refresh Questions</span>
                  </button>
                )}
              </div>
            )}

            {/* Learning Stats */}
            <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-t border-indigo-100">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span>Progress</span>
                  </div>
                  <div className="text-lg font-semibold text-indigo-600">85%</div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <Rocket className="w-4 h-4 text-purple-500" />
                    <span>Mastery</span>
                  </div>
                  <div className="text-lg font-semibold text-purple-600">Level 4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>

      {/* Audio Element for TTS */}
      <audio ref={audioRef} className="hidden" />

      {/* Reward Popup */}
      {showReward && (
        <RewardPopup
          reward={showReward}
          onClose={() => setShowReward(null)}
        />
      )}
    </>
  );
}

export default AILearningPlan2Page;