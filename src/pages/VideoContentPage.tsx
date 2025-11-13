import { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { getChatResponse, speechToText, textToSpeech } from '../utils/openai';
import WaveSurfer from 'wavesurfer.js';
import RecordRTC from 'recordrtc';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Settings,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  FileText,
  Download,
  MessageSquare,
  ThumbsUp,
  BookOpen,
  ArrowLeft,
  Video,
  Send,
  Bot,
  Mic,
  Forward,
  Rewind,
  Cog,
  Bookmark,
  Share2,
  Pencil,
  Save,
  Target
} from 'lucide-react';

interface VideoContent {
  title: string;
  description: string;
  videoUrl: string;
  duration: string;
  transcript: string;
  readings: {
    title: string;
    type: 'pdf' | 'doc';
    size: string;
  }[];
  nextContent: {
    title: string;
    type: 'video' | 'quiz';
    duration: string;
  };
}

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

export function VideoContentPage() {
  const navigate = useNavigate();
  const { moduleId, topicId, contentId } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<'notes' | 'transcript' | 'chat'>('notes');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const playerRef = useRef<YT.Player | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  
  // New state for enhanced features
  const [isRecording, setIsRecording] = useState(false);
  const [recorder, setRecorder] = useState<RecordRTC | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [notes, setNotes] = useState('');
  const [isNoteSaved, setIsNoteSaved] = useState(true);
  const [bookmarkedTime, setBookmarkedTime] = useState<number[]>([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const waveformRef = useRef<WaveSurfer>();
  const videoContainerRef = useRef<HTMLDivElement>(null);

  // This would come from your data store in a real app
  const content: VideoContent = {
    title: 'Introduction to Preamble',
    description: 'Understanding the significance and key elements of the Indian Constitution\'s Preamble',
    videoUrl: 'https://www.youtube.com/watch?v=_uN35ojTCbo',
    duration: '15:30',
    transcript: `In this lecture, we will explore the Preamble of the Indian Constitution.
    
The Preamble serves as an introduction to the Constitution and spells out its basic philosophy and fundamental values. It begins with the words "WE, THE PEOPLE OF INDIA," emphasizing the democratic and sovereign nature of the Indian State.

Key elements of the Preamble include:
1. Sovereign
2. Socialist
3. Secular
4. Democratic
5. Republic

These terms were carefully chosen by the framers of the Constitution to reflect the aspirations and values of the Indian nation...`,
    readings: [
      {
        title: 'Preamble Study Notes',
        type: 'pdf',
        size: '2.4 MB'
      },
      {
        title: 'Case Studies on Preamble',
        type: 'doc',
        size: '1.8 MB'
      }
    ],
    nextContent: {
      title: 'Basic Structure Doctrine',
      type: 'video',
      duration: '12:45'
    }
  };

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    // Initialize player when API is ready
    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new YT.Player('youtube-player', {
        videoId: content.videoUrl.split('v=')[1],
        playerVars: {
          controls: 1,
          modestbranding: 1,
          rel: 0,
          enablejsapi: 1
        },
        events: {
          onStateChange: (event) => {
            setIsPlaying(event.data === YT.PlayerState.PLAYING);
          }
        }
      });
    };

    // Initialize chat with greeting
    getChatResponse([], 'Indian Polity', 'Preamble').then(response => {
      setChatMessages([{
        id: '1',
        type: 'bot',
        content: response,
        timestamp: new Date()
      }]);
      setChatHistory([{ role: 'assistant', content: response }]);
    });

    return () => {
      playerRef.current?.destroy();
    };
  }, [content.videoUrl]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handlePlayPause = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    }
  };

  const handleMuteToggle = () => {
    if (playerRef.current) {
      if (isMuted) {
        playerRef.current.unMute();
      } else {
        playerRef.current.mute();
      }
      setIsMuted(!isMuted);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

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
        'Indian Polity',
        'Preamble'
      );

      const botResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setChatMessages(prev => [...prev, botResponse]);
      setChatHistory(prev => [...prev, { role: 'assistant', content: response }]);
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
          
          const response = await getChatResponse(
            [...chatHistory, { role: 'user', content: transcription }],
            'Indian Polity',
            'Preamble'
          );

          const botResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            type: 'bot',
            content: response,
            timestamp: new Date()
          };

          setChatMessages(prev => [...prev, botResponse]);
          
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

  const handleSeek = (seconds: number) => {
    if (playerRef.current) {
      const currentTime = playerRef.current.getCurrentTime();
      playerRef.current.seekTo(currentTime + seconds);
    }
  };

  const toggleFullscreen = () => {
    if (!videoContainerRef.current) return;

    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleSpeedChange = (speed: number) => {
    if (playerRef.current) {
      playerRef.current.setPlaybackRate(speed);
      setPlaybackSpeed(speed);
    }
  };

  const handleBookmark = () => {
    if (playerRef.current) {
      const time = playerRef.current.getCurrentTime();
      setBookmarkedTime(prev => [...prev, time]);
    }
  };

  const handleSaveNotes = () => {
    // In a real app, save notes to backend
    localStorage.setItem(`notes-${contentId}`, notes);
    setIsNoteSaved(true);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-2rem)]">
        {/* Main Content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Video Container */}
          <div 
            ref={videoContainerRef}
            className="relative bg-black aspect-video group"
          >
            <div id="youtube-player" className="absolute inset-0 w-full h-full" />

            {/* Enhanced Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="relative h-1 bg-white/30 rounded-full cursor-pointer">
                  <div 
                    className="absolute h-full bg-indigo-600 rounded-full"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                  {bookmarkedTime.map((time, index) => (
                    <div
                      key={index}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full top-1/2 -translate-y-1/2"
                      style={{ left: `${(time / duration) * 100}%` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-white/80 text-sm mt-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleSeek(-10)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <Rewind className="w-5 h-5" />
                  </button>
                  
                  <button 
                    onClick={handlePlayPause}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </button>
                  
                  <button 
                    onClick={() => handleSeek(10)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <Forward className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                    >
                      {isMuted ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                    <div className="w-24 h-1 bg-white/30 rounded-full">
                      <div className="w-3/4 h-full bg-white rounded-full" />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    onClick={handleBookmark}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <Bookmark className="w-5 h-5" />
                  </button>

                  <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <Cog className="w-5 h-5" />
                  </button>

                  <button
                    onClick={toggleFullscreen}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Settings Menu */}
              {showSettings && (
                <div className="absolute bottom-full right-0 mb-2 p-4 bg-black/90 rounded-lg">
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-white text-sm mb-2">Playback Speed</h4>
                      <div className="flex gap-2">
                        {[0.5, 1, 1.25, 1.5, 2].map(speed => (
                          <button
                            key={speed}
                            onClick={() => handleSpeedChange(speed)}
                            className={`px-2 py-1 rounded ${
                              playbackSpeed === speed
                                ? 'bg-indigo-600 text-white'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {speed}x
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-white text-sm mb-2">Quality</h4>
                      <select className="bg-white/10 text-white px-2 py-1 rounded">
                        <option value="auto">Auto</option>
                        <option value="1080p">1080p</option>
                        <option value="720p">720p</option>
                        <option value="480p">480p</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Content Details */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => navigate(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{content.title}</h1>
                  <p className="text-gray-600">{content.description}</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Reading Materials */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200">
                    <h2 className="font-semibold">Reading Materials</h2>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {content.readings.map((reading, index) => (
                      <div key={index} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-medium">{reading.title}</h3>
                            <div className="text-sm text-gray-600">
                              {reading.type.toUpperCase()} • {reading.size}
                            </div>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Content */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200">
                    <h2 className="font-semibold">Next Up</h2>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                        {content.nextContent.type === 'video' ? (
                          <Video className="w-5 h-5" />
                        ) : (
                          <Target className="w-5 h-5" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{content.nextContent.title}</h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {content.nextContent.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            {content.nextContent.type === 'video' ? (
                              <Video className="w-4 h-4" />
                            ) : (
                              <Target className="w-4 h-4" />
                            )}
                            {content.nextContent.type.charAt(0).toUpperCase() + content.nextContent.type.slice(1)}
                          </div>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Play className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-96 border-l border-gray-200 bg-white overflow-hidden flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'notes'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Notes
            </button>
            <button
              onClick={() => setActiveTab('transcript')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'transcript'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Transcript
            </button>
            <button
              onClick={() => setActiveTab('chat')}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'chat'
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              AI Chat
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'notes' && (
              <div className="p-4 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">Your Notes</h3>
                  <div className="flex items-center gap-2">
                    {!isNoteSaved && (
                      <span className="text-sm text-yellow-600">Unsaved changes</span>
                    )}
                    <button
                      onClick={handleSaveNotes}
                      disabled={isNoteSaved}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => {
                    setNotes(e.target.value);
                    setIsNoteSaved(false);
                  }}
                  placeholder="Take notes while watching..."
                  className="flex-1 w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 resize-none"
                />
              </div>
            )}

            {activeTab === 'transcript' && (
              <div className="p-4">
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap">{content.transcript}</p>
                </div>
              </div>
            )}

            {activeTab === 'chat' && (
              <div className="flex flex-col h-full">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map(message => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[80%] rounded-lg p-3 ${
                        message.type === 'user'
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        {message.content}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex items-center gap-2 text-gray-500">
                      <Bot className="w-4 h-4" />
                      <span>Typing...</span>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center gap-2">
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

                    <button
                      onClick={() => setAudioEnabled(!audioEnabled)}
                      className={`p-2 rounded-lg transition-colors ${
                        audioEnabled
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                    >
                      {audioEnabled ? (
                        <Volume2 className="w-5 h-5" />
                      ) : (
                        <VolumeX className="w-5 h-5" />
                      )}
                    </button>

                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask a question..."
                      className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                    />
                    
                    <button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim() || isTyping}
                      className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}