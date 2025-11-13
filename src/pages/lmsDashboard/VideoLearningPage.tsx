import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, Pause, Volume2, VolumeX, Maximize, Minimize, 
  Settings, Subtitles, Download,
  BookOpen, MessageSquare, Share2, Bookmark, ChevronRight,
  Brain, Award, FileText,
  Sun, Moon, Users,
  CheckCircle, Edit3, Send, ThumbsUp,
  Link2, ExternalLink,
  Rewind, FastForward,
  Video, BookmarkPlus,
  FileDown, ChevronLeft, Info, X, Star, Search
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface Chapter {
  id: string;
  title: string;
  timestamp: number;
  duration: number;
  completed: boolean;
}

interface Note {
  id: string;
  timestamp: number;
  content: string;
  createdAt: Date;
  tags?: string[];
  isPublic?: boolean;
}

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  timestamp: number;
  createdAt: Date;
  likes: number;
  replies?: Comment[];
  isLiked?: boolean;
}

interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'doc' | 'link' | 'exercise';
  url: string;
  icon: React.ReactNode;
}

interface Quiz {
  id: string;
  timestamp: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}


// This data would come from location.state or could be fetched based on content

const mockChapters: Chapter[] = [
  { id: '1', title: 'Introduction to Advanced Patterns', timestamp: 0, duration: 300, completed: false },
  { id: '2', title: 'Compound Components Pattern', timestamp: 300, duration: 600, completed: false },
  { id: '3', title: 'Render Props Pattern', timestamp: 900, duration: 450, completed: false },
  { id: '4', title: 'Custom Hooks Deep Dive', timestamp: 1350, duration: 750, completed: false },
  { id: '5', title: 'Performance Optimization', timestamp: 2100, duration: 600, completed: false },
  { id: '6', title: 'State Management Patterns', timestamp: 2700, duration: 500, completed: false },
  { id: '7', title: 'Testing Best Practices', timestamp: 3200, duration: 400, completed: false },
];

const mockResources: Resource[] = [
  { id: '1', title: 'Course Slides (PDF)', type: 'pdf', url: '#', icon: <FileText className="w-5 h-5" /> },
  { id: '2', title: 'Code Examples', type: 'link', url: '#', icon: <Link2 className="w-5 h-5" /> },
  { id: '3', title: 'Practice Exercises', type: 'exercise', url: '#', icon: <Edit3 className="w-5 h-5" /> },
  { id: '4', title: 'Additional Reading', type: 'doc', url: '#', icon: <BookOpen className="w-5 h-5" /> },
];

const mockQuizzes: Quiz[] = [
  {
    id: '1',
    timestamp: 600,
    question: 'What is the main benefit of using compound components?',
    options: [
      'Better performance',
      'Flexible component APIs',
      'Smaller bundle size',
      'Automatic state management'
    ],
    correctAnswer: 1,
    explanation: 'Compound components provide flexible and expressive component APIs by allowing parent and child components to share state implicitly.'
  },
  {
    id: '2',
    timestamp: 1500,
    question: 'Which hook is best for performance optimization?',
    options: [
      'useState',
      'useEffect',
      'useMemo',
      'useContext'
    ],
    correctAnswer: 2,
    explanation: 'useMemo helps optimize performance by memoizing expensive computations and preventing unnecessary recalculations.'
  }
];

export default function VideoLearningPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);
  
  // Get content from location state
  const content = location.state?.content;
  
  // Redirect if no content is passed
  useEffect(() => {
    if (!content) {
      navigate(-1);
    }
  }, [content, navigate]);
  
  // Return early if no content
  if (!content) {
    return null;
  }
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(() => {
    // Try to parse duration from content
    if (content.duration) {
      const parts = content.duration.split(':');
      if (parts.length === 2) {
        return parseInt(parts[0]) * 60 + parseInt(parts[1]);
      }
    }
    return 3600; // Default to 1 hour
  });
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState('1080p');
  const [, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [selectedSubtitle, setSelectedSubtitle] = useState('en');
  const [, setIsPiPActive] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'transcript' | 'notes' | 'discussion' | 'resources'>('overview');
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [bookmarkedTimestamps, setBookmarkedTimestamps] = useState<number[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [showQuizExplanation, setShowQuizExplanation] = useState(false);
  const [aiSummary, setAiSummary] = useState('');
  const [showAiSummary, setShowAiSummary] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'popular'>('newest');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  // Quality options
  const qualityOptions = ['1080p', '720p', '480p', '360p', 'Auto'];
  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
  const subtitleLanguages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'hi', name: 'Hindi' },
    { code: 'zh', name: 'Chinese' }
  ];

  useEffect(() => {
    // Simulate progress tracking
    const progressInterval = setInterval(() => {
      if (isPlaying) {
        setCurrentTime(prev => {
          const newTime = Math.min(prev + 1, duration);
          
          // Check for quiz triggers
          const quiz = mockQuizzes.find(q => Math.abs(q.timestamp - newTime) < 1 && !currentQuiz);
          if (quiz) {
            setIsPlaying(false);
            setCurrentQuiz(quiz);
          }
          
          // Update chapter completion
          const currentChapter = mockChapters.find(
            ch => newTime >= ch.timestamp && newTime < ch.timestamp + ch.duration
          );
          if (currentChapter && !completedChapters.includes(currentChapter.id)) {
            const chapterProgress = (newTime - currentChapter.timestamp) / currentChapter.duration;
            if (chapterProgress >= 0.9) {
              setCompletedChapters(prev => [...prev, currentChapter.id]);
            }
          }
          
          return newTime;
        });
      }
    }, 1000);

    return () => clearInterval(progressInterval);
  }, [isPlaying, currentQuiz, completedChapters, duration]);

  useEffect(() => {
    // Keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          toggleFullscreen();
          break;
        case 'm':
          toggleMute();
          break;
        case 'arrowleft':
          skip(-10);
          break;
        case 'arrowright':
          skip(10);
          break;
        case 'arrowup':
          e.preventDefault();
          adjustVolume(0.1);
          break;
        case 'arrowdown':
          e.preventDefault();
          adjustVolume(-0.1);
          break;
        case 'c':
          setShowSubtitles(!showSubtitles);
          break;
        case 'n':
          setShowNotes(!showNotes);
          break;
        case 't':
          setShowTranscript(!showTranscript);
          break;
        case 'b':
          addBookmark();
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [showSubtitles, showNotes, showTranscript]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const skip = (seconds: number) => setCurrentTime(prev => Math.max(0, Math.min(prev + seconds, duration)));
  const toggleMute = () => setIsMuted(!isMuted);
  const adjustVolume = (delta: number) => setVolume(prev => Math.max(0, Math.min(1, prev + delta)));
  
  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };


  const formatTime = (time: number) => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const saveNote = () => {
    if (!noteContent.trim()) return;
    
    const newNote: Note = {
      id: Date.now().toString(),
      timestamp: currentTime,
      content: noteContent,
      createdAt: new Date(),
      tags: extractTags(noteContent),
      isPublic: false
    };
    
    setNotes(prev => [...prev, newNote]);
    setNoteContent('');
  };

  const extractTags = (content: string): string[] => {
    const tagRegex = /#(\w+)/g;
    const matches = content.match(tagRegex);
    return matches ? matches.map(tag => tag.substring(1)) : [];
  };

  const jumpToTimestamp = (timestamp: number) => setCurrentTime(timestamp);

  const addBookmark = () => {
    if (!bookmarkedTimestamps.includes(currentTime)) {
      setBookmarkedTimestamps(prev => [...prev, currentTime].sort((a, b) => a - b));
    }
  };

  const removeBookmark = (timestamp: number) => {
    setBookmarkedTimestamps(prev => prev.filter(t => t !== timestamp));
  };

  const submitComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      userId: 'current-user',
      userName: 'John Doe',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      content: newComment,
      timestamp: currentTime,
      createdAt: new Date(),
      likes: 0,
      replies: [],
      isLiked: false
    };
    
    setComments(prev => [...prev, comment]);
    setNewComment('');
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedQuizAnswer(answerIndex);
    setShowQuizExplanation(true);
  };

  const closeQuiz = () => {
    setCurrentQuiz(null);
    setSelectedQuizAnswer(null);
    setShowQuizExplanation(false);
    setIsPlaying(true);
  };

  const generateAiSummary = async () => {
    setShowAiSummary(true);
    // Simulate AI summary generation
    setTimeout(() => {
      setAiSummary(`
        This video covers advanced React patterns including:
        
        • Compound Components: Learn how to create flexible component APIs
        • Render Props: Master the render prop pattern for sharing logic
        • Custom Hooks: Build reusable custom hooks for complex logic
        • Performance Optimization: Implement memoization and lazy loading
        • State Management: Explore advanced state management patterns
        
        Key takeaways:
        - Use compound components for flexible component composition
        - Implement render props when you need to share complex logic
        - Create custom hooks to extract and reuse component logic
        - Always measure performance before optimizing
        - Choose the right state management solution for your needs
      `);
    }, 1500);
  };

  const downloadVideo = async () => {
    setIsDownloading(true);
    
    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          // Trigger actual download
          const link = document.createElement('a');
          link.href = '#';
          link.download = `${content.title}.mp4`;
          link.click();
          return 0;
        }
        return prev + 10;
      });
    }, 500);
  };

  const generateCertificate = () => {
    const completionPercentage = (completedChapters.length / mockChapters.length) * 100;
    if (completionPercentage >= 80) {
      // Generate certificate logic
      alert('Certificate generated! Check your downloads.');
    } else {
      alert(`Complete at least 80% of the course to earn a certificate. Current progress: ${completionPercentage.toFixed(0)}%`);
    }
  };

  const shareVideo = () => {
    if (navigator.share) {
      navigator.share({
        title: content.title,
        text: content.description || content.title,
        url: window.location.href
      });
    } else {
      // Copy link to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const filteredComments = comments
    .filter(comment => {
      if (searchQuery) {
        return comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
               comment.userName.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'oldest':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'popular':
          return b.likes - a.likes;
        default:
          return 0;
      }
    });

  const completionPercentage = (completedChapters.length / mockChapters.length) * 100;

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className={`sticky top-0 z-40 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h1 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {content.title}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={shareVideo}
                className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={generateCertificate}
                className="px-4 py-2 bg-[#10ac8b] text-white rounded-lg hover:bg-[#0a7d64] transition-colors flex items-center gap-2"
              >
                <Award className="w-4 h-4" />
                Certificate
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <div className="space-y-4">
              <div 
                ref={containerRef}
                className={`relative aspect-video ${darkMode ? 'bg-black' : 'bg-gray-900'} rounded-xl overflow-hidden`}
                onMouseMove={handleMouseMove}
              >
                {/* YouTube Iframe */}
                <iframe
                  className="w-full h-full"
                  src={content.url}
                  title={content.title}
                  style={{ border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Quiz Overlay */}
              <AnimatePresence>
                {currentQuiz && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 flex items-center justify-center p-4 z-20"
                  >
                    <motion.div
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className={`max-w-2xl w-full ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          Quick Quiz
                        </h3>
                        <button
                          onClick={closeQuiz}
                          className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <p className={`mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {currentQuiz.question}
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        {currentQuiz.options.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => handleQuizAnswer(index)}
                            disabled={showQuizExplanation}
                            className={`w-full text-left p-4 rounded-lg border transition-all ${
                              showQuizExplanation
                                ? index === currentQuiz.correctAnswer
                                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                  : index === selectedQuizAnswer
                                  ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                  : darkMode
                                  ? 'border-gray-700 bg-gray-800'
                                  : 'border-gray-200 bg-gray-50'
                                : darkMode
                                ? 'border-gray-700 hover:border-gray-600 hover:bg-gray-800'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className={darkMode ? 'text-gray-200' : 'text-gray-800'}>
                                {option}
                              </span>
                              {showQuizExplanation && (
                                index === currentQuiz.correctAnswer ? (
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                ) : index === selectedQuizAnswer ? (
                                  <X className="w-5 h-5 text-red-500" />
                                ) : null
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                      
                      {showQuizExplanation && currentQuiz.explanation && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} mb-4`}
                        >
                          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {currentQuiz.explanation}
                          </p>
                        </motion.div>
                      )}
                      
                      {showQuizExplanation && (
                        <button
                          onClick={closeQuiz}
                          className="w-full py-3 bg-[#10ac8b] text-white rounded-lg hover:bg-[#0a7d64] transition-colors"
                        >
                          Continue Video
                        </button>
                      )}
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Custom Controls - Disabled for YouTube iframe 
                  YouTube has its own controls, so we don't need custom controls */}

              {/* YouTube Note */}
              <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} text-sm`}>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <Info className="w-4 h-4 inline mr-2" />
                  This is a YouTube video. Use YouTube's built-in controls for playback. Some features like chapter tracking and custom controls are not available for YouTube videos.
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm`}>
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex space-x-1 p-1">
                  {[
                    { id: 'overview', label: 'Overview', icon: <Info className="w-4 h-4" /> },
                    { id: 'transcript', label: 'Transcript', icon: <FileText className="w-4 h-4" /> },
                    { id: 'notes', label: 'Notes', icon: <Edit3 className="w-4 h-4" />, count: notes.length },
                    { id: 'discussion', label: 'Discussion', icon: <MessageSquare className="w-4 h-4" />, count: comments.length },
                    { id: 'resources', label: 'Resources', icon: <FileDown className="w-4 h-4" />, count: mockResources.length }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                        activeTab === tab.id
                          ? darkMode 
                            ? 'bg-gray-700 text-white' 
                            : 'bg-gray-100 text-gray-900'
                          : darkMode
                          ? 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      {tab.count !== undefined && tab.count > 0 && (
                        <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                          activeTab === tab.id
                            ? 'bg-[#10ac8b] text-white'
                            : darkMode
                            ? 'bg-gray-700 text-gray-300'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Instructor Info - Show if available */}
                    {content.instructor && (
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                          {content.instructor.avatar ? (
                            <img 
                              src={content.instructor.avatar} 
                              alt={content.instructor.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Users className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {content.instructor.name}
                          </h3>
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {content.instructor.title || 'Course Instructor'}
                          </p>
                          {content.instructor.rating && (
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                              <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {content.instructor.rating}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div>
                      <h3 className={`font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        About this video
                      </h3>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                        {content.description || 'No description available.'}
                      </p>
                    </div>

                    {/* Tags - Show if available */}
                    {content.tags && content.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {content.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-3 py-1 text-sm rounded-full ${
                              darkMode
                                ? 'bg-gray-700 text-gray-300'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* AI Summary */}
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <h3 className={`font-medium flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          <Brain className="w-5 h-5 text-[#10ac8b]" />
                          AI Summary
                        </h3>
                        <button
                          onClick={generateAiSummary}
                          className="text-sm text-[#10ac8b] hover:underline"
                        >
                          Generate Summary
                        </button>
                      </div>
                      {showAiSummary && aiSummary && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} whitespace-pre-line`}
                        >
                          {aiSummary}
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}

                {/* Transcript Tab */}
                {activeTab === 'transcript' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Video Transcript
                      </h3>
                      <button className="text-sm text-[#10ac8b] hover:underline flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                    <div className={`space-y-4 max-h-96 overflow-y-auto pr-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      {content.transcript ? (
                        <div className="whitespace-pre-wrap">{content.transcript}</div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="mb-4">
                            Transcript is not available for this video.
                          </p>
                          <p className="text-sm">
                            YouTube videos may have auto-generated captions available in the video player.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Notes Tab */}
                {activeTab === 'notes' && (
                  <div className="space-y-4">
                    {/* Note Input */}
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <textarea
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder="Add a note at this timestamp... Use #tags to organize"
                        className={`w-full px-3 py-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#10ac8b] ${
                          darkMode 
                            ? 'bg-gray-800 text-white placeholder-gray-400' 
                            : 'bg-white text-gray-900 placeholder-gray-500'
                        }`}
                        rows={3}
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {formatTime(currentTime)}
                        </span>
                        <button
                          onClick={saveNote}
                          disabled={!noteContent.trim()}
                          className="px-4 py-2 bg-[#10ac8b] text-white rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a7d64] transition-colors"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>

                    {/* Saved Notes */}
                    <div className="space-y-3">
                      {notes.length === 0 ? (
                        <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          No notes yet. Start taking notes while watching the video!
                        </p>
                      ) : (
                        notes.map((note) => (
                          <motion.div
                            key={note.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-lg cursor-pointer transition-colors ${
                              darkMode 
                                ? 'bg-gray-700 hover:bg-gray-600' 
                                : 'bg-gray-50 hover:bg-gray-100'
                            }`}
                            onClick={() => jumpToTimestamp(note.timestamp)}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[#10ac8b] text-sm font-medium">
                                {formatTime(note.timestamp)}
                              </span>
                              <div className="flex items-center gap-2">
                                {note.isPublic && (
                                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    Public
                                  </span>
                                )}
                                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                  {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {note.content}
                            </p>
                            {note.tags && note.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {note.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="text-xs px-2 py-1 bg-[#10ac8b]/20 text-[#10ac8b] rounded"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Discussion Tab */}
                {activeTab === 'discussion' && (
                  <div className="space-y-4">
                    {/* Search and Filter */}
                    <div className="flex gap-4 mb-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search comments..."
                          className={`w-full pl-10 pr-4 py-2 rounded-lg ${
                            darkMode
                              ? 'bg-gray-700 text-white placeholder-gray-400'
                              : 'bg-gray-100 text-gray-900 placeholder-gray-500'
                          }`}
                        />
                      </div>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className={`px-4 py-2 rounded-lg ${
                          darkMode
                            ? 'bg-gray-700 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                        <option value="popular">Most Popular</option>
                      </select>
                    </div>

                    {/* Comment Input */}
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Join the discussion..."
                        className={`w-full px-3 py-2 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#10ac8b] ${
                          darkMode 
                            ? 'bg-gray-800 text-white placeholder-gray-400' 
                            : 'bg-white text-gray-900 placeholder-gray-500'
                        }`}
                        rows={3}
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          Commenting at {formatTime(currentTime)}
                        </span>
                        <button
                          onClick={submitComment}
                          disabled={!newComment.trim()}
                          className="px-4 py-2 bg-[#10ac8b] text-white rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0a7d64] transition-colors flex items-center gap-2"
                        >
                          <Send className="w-4 h-4" />
                          Post Comment
                        </button>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-4">
                      {filteredComments.length === 0 ? (
                        <p className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          No comments yet. Be the first to comment!
                        </p>
                      ) : (
                        filteredComments.map((comment) => (
                          <motion.div
                            key={comment.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={comment.userAvatar}
                                alt={comment.userName}
                                className="w-10 h-10 rounded-full"
                              />
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                      {comment.userName}
                                    </h4>
                                    <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                      at {formatTime(comment.timestamp)}
                                    </span>
                                  </div>
                                  <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {new Date(comment.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className={`mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                  {comment.content}
                                </p>
                                <div className="flex items-center gap-4">
                                  <button className={`flex items-center gap-1 text-sm ${
                                    comment.isLiked 
                                      ? 'text-[#10ac8b]' 
                                      : darkMode 
                                      ? 'text-gray-400 hover:text-white' 
                                      : 'text-gray-500 hover:text-gray-700'
                                  }`}>
                                    <ThumbsUp className="w-4 h-4" />
                                    <span>{comment.likes}</span>
                                  </button>
                                  <button className={`text-sm ${
                                    darkMode 
                                      ? 'text-gray-400 hover:text-white' 
                                      : 'text-gray-500 hover:text-gray-700'
                                  }`}>
                                    Reply
                                  </button>
                                  <button 
                                    onClick={() => jumpToTimestamp(comment.timestamp)}
                                    className="text-sm text-[#10ac8b] hover:underline"
                                  >
                                    Jump to timestamp
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {/* Resources Tab */}
                {activeTab === 'resources' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Course Resources
                      </h3>
                      <button 
                        onClick={downloadVideo}
                        className="text-sm text-[#10ac8b] hover:underline flex items-center gap-1"
                      >
                        <Download className="w-4 h-4" />
                        Download Video
                      </button>
                    </div>

                    {/* Download Progress */}
                    {isDownloading && (
                      <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                            Downloading video...
                          </span>
                          <span className="text-sm text-[#10ac8b]">{downloadProgress}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-[#10ac8b] transition-all duration-300"
                            style={{ width: `${downloadProgress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Resources List */}
                    <div className="grid gap-3">
                      {mockResources.map((resource) => (
                        <motion.a
                          key={resource.id}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                            darkMode
                              ? 'bg-gray-700 hover:bg-gray-600'
                              : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              darkMode ? 'bg-gray-600' : 'bg-gray-200'
                            }`}>
                              {resource.icon}
                            </div>
                            <div>
                              <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                                {resource.title}
                              </h4>
                              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {resource.type.toUpperCase()}
                              </p>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-sm`}>
              <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Your Progress
              </h3>
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Course Completion
                  </span>
                  <span className="text-sm font-medium text-[#10ac8b]">
                    {completionPercentage.toFixed(0)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#10ac8b] transition-all duration-300"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {completedChapters.length}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Chapters Complete
                  </p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {notes.length}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Notes Taken
                  </p>
                </div>
                <div className="text-center">
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {bookmarkedTimestamps.length}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Bookmarks
                  </p>
                </div>
              </div>
            </div>

            {/* Chapters */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-sm`}>
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Chapters
                </h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {mockChapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    onClick={() => jumpToTimestamp(chapter.timestamp)}
                    className={`w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-0 ${
                      currentTime >= chapter.timestamp && currentTime < chapter.timestamp + chapter.duration
                        ? darkMode ? 'bg-gray-700' : 'bg-gray-50'
                        : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        completedChapters.includes(chapter.id)
                          ? 'bg-green-500 text-white'
                          : currentTime >= chapter.timestamp && currentTime < chapter.timestamp + chapter.duration
                          ? 'bg-[#10ac8b] text-white'
                          : darkMode
                          ? 'bg-gray-700 text-gray-400'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {completedChapters.includes(chapter.id) ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="text-left">
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {chapter.title}
                        </p>
                        <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {formatTime(chapter.duration)}
                        </p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Bookmarks */}
            {bookmarkedTimestamps.length > 0 && (
              <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-sm`}>
                <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Bookmarks
                </h3>
                <div className="space-y-2">
                  {bookmarkedTimestamps.map((timestamp, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-50'
                      }`}
                    >
                      <button
                        onClick={() => jumpToTimestamp(timestamp)}
                        className="flex items-center gap-2 text-sm text-[#10ac8b] hover:underline"
                      >
                        <Bookmark className="w-4 h-4" />
                        {formatTime(timestamp)}
                      </button>
                      <button
                        onClick={() => removeBookmark(timestamp)}
                        className={`p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Videos */}
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl p-6 shadow-sm`}>
              <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Related Videos
              </h3>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`flex gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-24 h-16 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className={`font-medium text-sm mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        React Performance Tips
                      </h4>
                      <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        15:32 • 2.3k views
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}