import BackButton from "@/components/BackButton";
import { useGetSyllabusChaptersQuery, useSaveReadingContentMutation } from "@/redux/apiService/syllabusService";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Bookmark,
  BookOpen,
  Brain,
  CheckCircle,
  ChevronRight,
  Download,
  Edit3,
  ExternalLink,
  FileDown,
  FileText,
  Info,
  Link2,
  MessageSquare,
  Moon,
  Search,
  Send,
  Share2,
  Star,
  Sun,
  ThumbsUp,
  Users,
  Video,
  X
} from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Chapter {
  id: string;
  title: string;
  timestamp: number;
  duration: number;
  completed: boolean;
  videoUrl?: string;
  description?: string;
  thumbnail?: string;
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
  type: "pdf" | "doc" | "link" | "exercise";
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

const mockResources: Resource[] = [
  { id: "1", title: "Course Slides (PDF)", type: "pdf", url: "#", icon: <FileText className="h-5 w-5" /> },
  { id: "2", title: "Code Examples", type: "link", url: "#", icon: <Link2 className="h-5 w-5" /> },
  { id: "3", title: "Practice Exercises", type: "exercise", url: "#", icon: <Edit3 className="h-5 w-5" /> },
  { id: "4", title: "Additional Reading", type: "doc", url: "#", icon: <BookOpen className="h-5 w-5" /> }
];

const mockQuizzes: Quiz[] = [
  {
    id: "1",
    timestamp: 600,
    question: "What is the main benefit of using compound components?",
    options: ["Better performance", "Flexible component APIs", "Smaller bundle size", "Automatic state management"],
    correctAnswer: 1,
    explanation:
      "Compound components provide flexible and expressive component APIs by allowing parent and child components to share state implicitly."
  },
  {
    id: "2",
    timestamp: 1500,
    question: "Which hook is best for performance optimization?",
    options: ["useState", "useEffect", "useMemo", "useContext"],
    correctAnswer: 2,
    explanation: "useMemo helps optimize performance by memoizing expensive computations and preventing unnecessary recalculations."
  }
];

interface Content {
  id: string;
  title: string;
  description: string;
  duration: number;
  filePath: string;
  thumbnail: string;
  fileMimeType: string;
  difficultyLevel: string;
  instructor: {
    avatar: string;
    name: string;
    title: string;
    rating: number;
  };
  tags: string[];
  transcript: string;
}

interface ChaptersResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    count: number;
    rows: {
      id: string;
      title: string;
      description: string;
      duration: string;
      filePath: string;
      thumbnail: string;
      fileSize: string;
      fileMimeType: string;
      status: string;
      syllabusContentId: string;
      syllabusContentMaterialId: string;
      createdAt: string;
      updatedAt: string;
      deletedAt: string | null;
    }[];
  };
}

export default function VideoLearningPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { syllabusContentMaterialId } = location.state;
  const [darkMode, setDarkMode] = useState(false);
  const [saveReadingContent, { isLoading: isSavingCompletion }] = useSaveReadingContentMutation();

  // Get content from location state
  const content: Content = location.state?.content;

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
    if (content.duration && typeof content.duration === "number") {
      return content.duration;
    }
    return 3600; // Default to 1 hour in seconds
  });
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [notes, setNotes] = useState<Note[]>([]);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "transcript" | "notes" | "discussion" | "resources">("overview");
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);
  const [bookmarkedTimestamps, setBookmarkedTimestamps] = useState<number[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [showQuizExplanation, setShowQuizExplanation] = useState(false);
  const [aiSummary, setAiSummary] = useState("");
  const [showAiSummary, setShowAiSummary] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "popular">("newest");
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();
  const [chaptersList, setChaptersList] = useState<Chapter[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [loadingChapters, setLoadingChapters] = useState(false);
  const chaptersContainerRef = useRef<HTMLDivElement>(null);
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null);
  const [chapterVideoUrl, setChapterVideoUrl] = useState<string>("");

  const { data: chapters, isFetching } = useGetSyllabusChaptersQuery({ syllabusContentMaterialId: content.id, page, limit });

  console.log({ chapters });

  // Accumulate chapters as pages are loaded
  useEffect(() => {
    if (chapters && chapters.data && chapters.data.rows) {
      const newChapters: Chapter[] = chapters.data.rows.map((chapter, index) => ({
        id: String(chapter.id),
        title: chapter.title,
        timestamp: (page - 1) * limit * 300 + index * 300,
        duration: parseFloat(String(chapter.duration)) || 300,
        completed: completedChapters.includes(String(chapter.id)),
        videoUrl: chapter.filePath,
        description: chapter.description,
        thumbnail: chapter.thumbnail
      }));

      console.log("Page:", page, "New chapters:", newChapters.length, "Total count:", chapters.data.count);

      setChaptersList((prev) => {
        // Avoid duplicates
        const existingIds = new Set(prev.map((c) => c.id));
        const filteredNewChapters = newChapters.filter((c) => !existingIds.has(c.id));
        const updatedList = [...prev, ...filteredNewChapters];
        console.log("Updated chapters list length:", updatedList.length);

        // hasMore should be true if we received the full limit of items
        // and we haven't reached the total count yet
        const totalReceived = updatedList.length;
        setHasMore(newChapters.length === limit && totalReceived < chapters.data.count);

        console.log("Has more:", newChapters.length === limit && totalReceived < chapters.data.count);

        return updatedList;
      });
    }
    setLoadingChapters(false);
  }, [chapters, page, completedChapters, limit, chaptersList.length]);

  // Reset chapters list if content changes
  useEffect(() => {
    console.log("Resetting chapters list for content:", content.id);
    setChaptersList([]);
    setPage(1);
    setHasMore(true);
    setLoadingChapters(false);
  }, [content.id]);

  // Infinite scroll handler
  const handleChaptersScroll = useCallback(() => {
    const container = chaptersContainerRef.current;
    if (!container || loadingChapters || !hasMore) {
      console.log("Scroll handler skipped:", {
        hasContainer: !!container,
        loadingChapters,
        hasMore
      });
      return;
    }

    const scrollPosition = container.scrollTop + container.clientHeight;
    const scrollHeight = container.scrollHeight;
    const threshold = 10;

    console.log("Scroll check:", {
      scrollPosition,
      scrollHeight,
      threshold,
      shouldLoad: scrollPosition >= scrollHeight - threshold
    });

    if (scrollPosition >= scrollHeight - threshold) {
      console.log("Loading next page:", page + 1);
      setLoadingChapters(true);
      setPage((prev) => prev + 1);
    }
  }, [loadingChapters, hasMore, page]);

  useEffect(() => {
    const container = chaptersContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleChaptersScroll);
      return () => container.removeEventListener("scroll", handleChaptersScroll);
    }
  }, [handleChaptersScroll]);

  // Quality options
  const qualityOptions = ["1080p", "720p", "480p", "360p", "Auto"];
  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];

  useEffect(() => {
    // Simulate progress tracking
    const progressInterval = setInterval(() => {
      if (isPlaying) {
        setCurrentTime((prev) => {
          const newTime = Math.min(prev + 1, duration || 0);

          // Check for quiz triggers
          const quiz = mockQuizzes.find((q) => Math.abs(q.timestamp - newTime) < 1 && !currentQuiz);
          if (quiz) {
            setIsPlaying(false);
            setCurrentQuiz(quiz);
          }

          // Update chapter completion
          const currentChapter = chaptersList.find((ch: Chapter) => newTime >= ch.timestamp && newTime < ch.timestamp + ch.duration);
          if (currentChapter && !completedChapters.includes(String(currentChapter.id))) {
            const chapterProgress = (newTime - currentChapter.timestamp) / currentChapter.duration;
            if (chapterProgress >= 0.9) {
              setCompletedChapters((prev) => [...prev, String(currentChapter.id)]);
            }
          }

          return newTime;
        });
      }
    }, 1000);

    return () => clearInterval(progressInterval);
  }, [isPlaying, currentQuiz, completedChapters, duration, chaptersList]);

  useEffect(() => {
    // Keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key.toLowerCase()) {
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "f":
          toggleFullscreen();
          break;
        case "m":
          toggleMute();
          break;
        case "arrowleft":
          skip(-10);
          break;
        case "arrowright":
          skip(10);
          break;
        case "arrowup":
          e.preventDefault();
          adjustVolume(0.1);
          break;
        case "arrowdown":
          e.preventDefault();
          adjustVolume(-0.1);
          break;
        case "c":
          setShowSubtitles(!showSubtitles);
          break;
        case "n":
          setShowNotes(!showNotes);
          break;
        case "t":
          setShowTranscript(!showTranscript);
          break;
        case "b":
          addBookmark();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [showSubtitles, showNotes, showTranscript]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const skip = (seconds: number) => setCurrentTime((prev) => Math.max(0, Math.min(prev + seconds, duration || 0)));
  const toggleMute = () => setIsMuted(!isMuted);
  const adjustVolume = (delta: number) => setVolume((prev) => Math.max(0, Math.min(1, prev + delta)));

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
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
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

    setNotes((prev) => [...prev, newNote]);
    setNoteContent("");
  };

  const extractTags = (content: string): string[] => {
    const tagRegex = /#(\w+)/g;
    const matches = content.match(tagRegex);
    return matches ? matches.map((tag) => tag.substring(1)) : [];
  };

  const jumpToTimestamp = (timestamp: number) => setCurrentTime(timestamp);

  const addBookmark = () => {
    if (!bookmarkedTimestamps.includes(Number(currentTime))) {
      setBookmarkedTimestamps((prev) => [...prev, Number(currentTime)].sort((a, b) => a - b));
    }
  };

  const removeBookmark = (timestamp: number) => {
    setBookmarkedTimestamps((prev) => prev.filter((t) => t !== timestamp));
  };

  const submitComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      userId: "current-user",
      userName: "John Doe",
      userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
      content: newComment,
      timestamp: currentTime,
      createdAt: new Date(),
      likes: 0,
      replies: [],
      isLiked: false
    };

    setComments((prev) => [...prev, comment]);
    setNewComment("");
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
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsDownloading(false);
          // Trigger actual download
          const link = document.createElement("a");
          link.href = "#";
          link.download = `${content.title}.mp4`;
          link.click();
          return 0;
        }
        return prev + 10;
      });
    }, 500);
  };

  const generateCertificate = () => {
    const completionPercentage = (completedChapters.length / chaptersList.length) * 100;
    if (completionPercentage >= 80) {
      // Generate certificate logic
      alert("Certificate generated! Check your downloads.");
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
      alert("Link copied to clipboard!");
    }
  };

  const handleCompleteCourse = async () => {
    try {
      await saveReadingContent({
        contentId: syllabusContentMaterialId,
        syllabusContentMaterialId: content.id,
        partlyComplete: false
      });
      toast.success("Course completed successfully");
      navigate(-1);
    } catch (error) {
      console.error("Error saving course completion:", error);
    }
  };

  const filteredComments = comments
    .filter((comment) => {
      if (searchQuery) {
        return (
          comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          comment.userName.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.createdAt.getTime() - a.createdAt.getTime();
        case "oldest":
          return a.createdAt.getTime() - b.createdAt.getTime();
        case "popular":
          return b.likes - a.likes;
        default:
          return 0;
      }
    });

  const completionPercentage = (completedChapters.length / chaptersList.length) * 100;

  // Handle chapter click
  const handleChapterClick = (chapter: Chapter) => {
    console.log("Chapter clicked:", chapter);
    setCurrentChapter(chapter);
    setChapterVideoUrl(chapter.videoUrl || content.filePath);
    jumpToTimestamp(chapter.timestamp);

    // Update the video player source if it's different
    if (chapter.videoUrl && chapter.videoUrl !== content.filePath) {
      // You might need to implement a way to update the iframe src
      // For now, we'll store the URL and you can implement the video player update
      console.log("Switching to chapter video:", chapter.videoUrl);
    }
  };

  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      {/* Header */}
      <div className={`sticky top-0 z-40 ${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <BackButton
                iconOnly
                onClick={() =>
                  navigate(
                    `/module/c474be4c-4421-495d-9054-276fb747aea0/topic/06ee412c-b556-469a-8896-5b456a25164f?topicTitle=THE+MUGHAL+EMPIRE+%281526-1857%29&subtopic=0aeb5a8d-5807-11f0-a64a-3a898b541d64`
                  )
                }
              />
              <h1 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{content.title}</h1>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`rounded-lg p-2 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"} transition-colors`}
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={shareVideo}
                className={`rounded-lg p-2 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"} transition-colors`}
              >
                <Share2 className="h-5 w-5" />
              </button>

              <button
                onClick={handleCompleteCourse}
                disabled={isSavingCompletion}
                className="flex items-center gap-2 rounded-lg bg-[#10ac8b] px-4 py-2 text-white transition-colors hover:bg-[#0a7d64] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Award className="h-4 w-4" />
                {isSavingCompletion ? "Saving..." : "Complete Course"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Video Player */}
            <div className="space-y-4">
              <div
                ref={containerRef}
                className={`relative aspect-video ${darkMode ? "bg-black" : "bg-gray-900"} overflow-hidden rounded-xl`}
                onMouseMove={handleMouseMove}
              >
                {/* YouTube Iframe */}
                <iframe
                  className="h-full w-full"
                  src={currentChapter?.videoUrl || content.filePath}
                  title={content.title}
                  style={{ border: "none" }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>

              {/* Chapter Info Display */}
              {currentChapter && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-xl p-4 ${darkMode ? "bg-gray-800" : "bg-white"} shadow-sm`}
                >
                  <div className="flex items-start gap-4">
                    {currentChapter.thumbnail && (
                      <img src={currentChapter.thumbnail} alt={currentChapter.title} className="h-16 w-24 rounded-lg object-cover" />
                    )}
                    <div className="flex-1">
                      <h3 className={`mb-2 text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>{currentChapter.title}</h3>
                      {currentChapter.description && (
                        <p className={`mb-2 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>{currentChapter.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs">
                        <span className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                          Duration: {formatTime(currentChapter.duration)}
                        </span>
                        <span className={`${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                          Timestamp: {formatTime(currentChapter.timestamp)}
                        </span>
                        {currentChapter.completed && (
                          <span className="flex items-center gap-1 text-green-500">
                            <CheckCircle className="h-3 w-3" />
                            Completed
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setCurrentChapter(null)}
                      className={`rounded-lg p-2 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Quiz Overlay */}
              {false && (
                <AnimatePresence>
                  {currentQuiz && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-20 flex items-center justify-center bg-black/90 p-4"
                    >
                      <motion.div
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className={`w-full max-w-2xl ${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-6`}
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className={`text-xl font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Quick Quiz</h3>
                          <button onClick={closeQuiz} className={`rounded-lg p-2 ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}>
                            <X className="h-5 w-5" />
                          </button>
                        </div>

                        <p className={`mb-6 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{currentQuiz?.question}</p>

                        <div className="mb-6 space-y-3">
                          {currentQuiz?.options.map((option, index) => (
                            <button
                              key={index}
                              onClick={() => handleQuizAnswer(index)}
                              disabled={showQuizExplanation}
                              className={`w-full rounded-lg border p-4 text-left transition-all ${
                                showQuizExplanation
                                  ? index === currentQuiz?.correctAnswer
                                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                                    : index === selectedQuizAnswer
                                      ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                                      : darkMode
                                        ? "border-gray-700 bg-gray-800"
                                        : "border-gray-200 bg-gray-50"
                                  : darkMode
                                    ? "border-gray-700 hover:border-gray-600 hover:bg-gray-800"
                                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className={darkMode ? "text-gray-200" : "text-gray-800"}>{option}</span>
                                {showQuizExplanation &&
                                  (index === currentQuiz?.correctAnswer ? (
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                  ) : index === selectedQuizAnswer ? (
                                    <X className="h-5 w-5 text-red-500" />
                                  ) : null)}
                              </div>
                            </button>
                          ))}
                        </div>

                        {showQuizExplanation && currentQuiz?.explanation && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-blue-50"} mb-4`}
                          >
                            <p className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{currentQuiz?.explanation}</p>
                          </motion.div>
                        )}

                        {showQuizExplanation && (
                          <button
                            onClick={closeQuiz}
                            className="w-full rounded-lg bg-[#10ac8b] py-3 text-white transition-colors hover:bg-[#0a7d64]"
                          >
                            Continue Video
                          </button>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

              {/* Custom Controls - Disabled for YouTube iframe 
                  YouTube has its own controls, so we don't need custom controls */}

              {/* YouTube Note */}
              {false && (
                <div className={`rounded-lg p-4 ${darkMode ? "bg-gray-800" : "bg-gray-50"} text-sm`}>
                  <p className={`${darkMode ? "text-gray-400" : "text-gray-600"}`}>
                    <Info className="mr-2 inline h-4 w-4" />
                    This is a YouTube video. Use YouTube's built-in controls for playback. Some features like chapter tracking and custom
                    controls are not available for YouTube videos.
                  </p>
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow-sm`}>
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex space-x-1 p-1">
                  {[
                    { id: "overview", label: "Overview", icon: <Info className="h-4 w-4" /> },
                    { id: "transcript", label: "Transcript", icon: <FileText className="h-4 w-4" />, disabled: true },
                    { id: "notes", label: "Notes", icon: <Edit3 className="h-4 w-4" />, count: notes.length, disabled: true },
                    {
                      id: "discussion",
                      label: "Discussion",
                      icon: <MessageSquare className="h-4 w-4" />,
                      count: comments.length,
                      disabled: true
                    },
                    {
                      id: "resources",
                      label: "Resources",
                      icon: <FileDown className="h-4 w-4" />,
                      count: 0,
                      disabled: true
                    }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => (tab.disabled ? null : setActiveTab(tab.id as any))}
                      disabled={tab.disabled}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all disabled:cursor-not-allowed ${
                        activeTab === tab.id
                          ? darkMode
                            ? "bg-gray-700 text-white"
                            : "bg-gray-100 text-gray-900"
                          : darkMode
                            ? "text-gray-400 hover:bg-gray-700/50 hover:text-white"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                      }`}
                    >
                      {tab.icon}
                      <span>{tab.label}</span>
                      {tab.count !== undefined && tab.count > 0 && (
                        <span
                          className={`ml-1 rounded-full px-2 py-0.5 text-xs ${
                            activeTab === tab.id
                              ? "bg-[#10ac8b] text-white"
                              : darkMode
                                ? "bg-gray-700 text-gray-300"
                                : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    {/* Instructor Info - Show if available */}
                    {content?.instructor && (
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                          {content.instructor.avatar ? (
                            <img src={content.instructor.avatar} alt={content.instructor.name} className="h-full w-full object-cover" />
                          ) : (
                            <Users className="h-6 w-6 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <h3 className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>{content.instructor.name}</h3>
                          <p className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                            {content.instructor.title || "Course Instructor"}
                          </p>
                          {content.instructor.rating && (
                            <div className="mt-1 flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{content.instructor.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div>
                      <h3 className={`mb-2 font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>About this video</h3>
                      <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} leading-relaxed`}>
                        {content.description || "No description available."}
                      </p>
                    </div>

                    {/* Tags - Show if available */}
                    {content.tags && content.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {content.tags.map((tag: string) => (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 text-sm ${darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-700"}`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* AI Summary */}
                    {false && (
                      <div className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                        <div className="mb-3 flex items-center justify-between">
                          <h3 className={`flex items-center gap-2 font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>
                            <Brain className="h-5 w-5 text-[#10ac8b]" />
                            AI Summary
                          </h3>
                          <button onClick={generateAiSummary} className="text-sm text-[#10ac8b] hover:underline">
                            Generate Summary
                          </button>
                        </div>
                        {showAiSummary && aiSummary && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"} whitespace-pre-line`}
                          >
                            {aiSummary}
                          </motion.div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Transcript Tab */}
                {activeTab === "transcript" && (
                  <div className="space-y-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>Video Transcript</h3>
                      <button className="flex items-center gap-1 text-sm text-[#10ac8b] hover:underline">
                        <Download className="h-4 w-4" />
                        Download
                      </button>
                    </div>
                    <div className={`max-h-96 space-y-4 overflow-y-auto pr-2 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                      {content.transcript ? (
                        <div className="whitespace-pre-wrap">{content.transcript}</div>
                      ) : (
                        <div className="py-8 text-center">
                          <p className="mb-4">Transcript is not available for this video.</p>
                          <p className="text-sm">YouTube videos may have auto-generated captions available in the video player.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Notes Tab */}
                {activeTab === "notes" && (
                  <div className="space-y-4">
                    {/* Note Input */}
                    <div className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                      <textarea
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder="Add a note at this timestamp... Use #tags to organize"
                        className={`w-full resize-none rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#10ac8b] ${
                          darkMode ? "bg-gray-800 text-white placeholder-gray-400" : "bg-white text-gray-900 placeholder-gray-500"
                        }`}
                        rows={3}
                      />
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{formatTime(currentTime)}</span>
                        <button
                          onClick={saveNote}
                          disabled={!noteContent.trim()}
                          className="rounded-lg bg-[#10ac8b] px-4 py-2 text-sm text-white transition-colors hover:bg-[#0a7d64] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Save Note
                        </button>
                      </div>
                    </div>

                    {/* Saved Notes */}
                    <div className="space-y-3">
                      {notes.length === 0 ? (
                        <p className={`py-8 text-center ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                          No notes yet. Start taking notes while watching the video!
                        </p>
                      ) : (
                        notes.map((note) => (
                          <motion.div
                            key={note.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`cursor-pointer rounded-lg p-4 transition-colors ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-50 hover:bg-gray-100"}`}
                            onClick={() => jumpToTimestamp(note.timestamp)}
                          >
                            <div className="mb-2 flex items-start justify-between">
                              <span className="text-sm font-medium text-[#10ac8b]">{formatTime(note.timestamp)}</span>
                              <div className="flex items-center gap-2">
                                {note.isPublic && <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>Public</span>}
                                <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                                  {new Date(note.createdAt).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <p className={`${darkMode ? "text-gray-300" : "text-gray-700"}`}>{note.content}</p>
                            {note.tags && note.tags.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {note.tags.map((tag) => (
                                  <span key={tag} className="rounded bg-[#10ac8b]/20 px-2 py-1 text-xs text-[#10ac8b]">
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
                {activeTab === "discussion" && (
                  <div className="space-y-4">
                    {/* Search and Filter */}
                    <div className="mb-4 flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search comments..."
                          className={`w-full rounded-lg py-2 pl-10 pr-4 ${
                            darkMode ? "bg-gray-700 text-white placeholder-gray-400" : "bg-gray-100 text-gray-900 placeholder-gray-500"
                          }`}
                        />
                      </div>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className={`rounded-lg px-4 py-2 ${darkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-gray-900"}`}
                      >
                        <option value="newest">Newest</option>
                        <option value="oldest">Oldest</option>
                        <option value="popular">Most Popular</option>
                      </select>
                    </div>

                    {/* Comment Input */}
                    <div className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Join the discussion..."
                        className={`w-full resize-none rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#10ac8b] ${
                          darkMode ? "bg-gray-800 text-white placeholder-gray-400" : "bg-white text-gray-900 placeholder-gray-500"
                        }`}
                        rows={3}
                      />
                      <div className="mt-2 flex items-center justify-between">
                        <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                          Commenting at {formatTime(currentTime)}
                        </span>
                        <button
                          onClick={submitComment}
                          disabled={!newComment.trim()}
                          className="flex items-center gap-2 rounded-lg bg-[#10ac8b] px-4 py-2 text-sm text-white transition-colors hover:bg-[#0a7d64] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Send className="h-4 w-4" />
                          Post Comment
                        </button>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="space-y-4">
                      {filteredComments.length === 0 ? (
                        <p className={`py-8 text-center ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                          No comments yet. Be the first to comment!
                        </p>
                      ) : (
                        filteredComments.map((comment) => (
                          <motion.div
                            key={comment.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
                          >
                            <div className="flex items-start gap-3">
                              <img src={comment.userAvatar} alt={comment.userName} className="h-10 w-10 rounded-full" />
                              <div className="flex-1">
                                <div className="mb-1 flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <h4 className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>{comment.userName}</h4>
                                    <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                                      at {formatTime(comment.timestamp)}
                                    </span>
                                  </div>
                                  <span className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
                                    {new Date(comment.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                                <p className={`mb-2 ${darkMode ? "text-gray-300" : "text-gray-700"}`}>{comment.content}</p>
                                <div className="flex items-center gap-4">
                                  <button
                                    className={`flex items-center gap-1 text-sm ${
                                      comment.isLiked
                                        ? "text-[#10ac8b]"
                                        : darkMode
                                          ? "text-gray-400 hover:text-white"
                                          : "text-gray-500 hover:text-gray-700"
                                    }`}
                                  >
                                    <ThumbsUp className="h-4 w-4" />
                                    <span>{comment.likes}</span>
                                  </button>
                                  <button
                                    className={`text-sm ${darkMode ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-700"}`}
                                  >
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
                {activeTab === "resources" && (
                  <div className="space-y-4">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>Course Resources</h3>
                      <button onClick={downloadVideo} className="flex items-center gap-1 text-sm text-[#10ac8b] hover:underline">
                        <Download className="h-4 w-4" />
                        Download Video
                      </button>
                    </div>

                    {/* Download Progress */}
                    {isDownloading && (
                      <div className={`rounded-lg p-4 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}>
                        <div className="mb-2 flex items-center justify-between">
                          <span className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-600"}`}>Downloading video...</span>
                          <span className="text-sm text-[#10ac8b]">{downloadProgress}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-600">
                          <div className="h-full bg-[#10ac8b] transition-all duration-300" style={{ width: `${downloadProgress}%` }} />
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
                          className={`flex items-center justify-between rounded-lg p-4 transition-colors ${
                            darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-50 hover:bg-gray-100"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`rounded-lg p-2 ${darkMode ? "bg-gray-600" : "bg-gray-200"}`}>{resource.icon}</div>
                            <div>
                              <h4 className={`font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>{resource.title}</h4>
                              <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{resource.type.toUpperCase()}</p>
                            </div>
                          </div>
                          <ExternalLink className="h-4 w-4 text-gray-400" />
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
            {false && (
              <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-6 shadow-sm`}>
                <h3 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Your Progress</h3>
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Course Completion</span>
                    <span className="text-sm font-medium text-[#10ac8b]">{completionPercentage.toFixed(0)}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                    <div className="h-full bg-[#10ac8b] transition-all duration-300" style={{ width: `${completionPercentage}%` }} />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{completedChapters.length}</p>
                    <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Chapters Complete</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{notes.length}</p>
                    <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Notes Taken</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>{bookmarkedTimestamps.length}</p>
                    <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-600"}`}>Bookmarks</p>
                  </div>
                </div>
              </div>
            )}

            {/* Chapters */}
            <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl shadow-sm`}>
              <div className="border-b border-gray-200 p-6 dark:border-gray-700">
                <h3 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Chapters</h3>
                <p className="text-sm text-gray-500">Please click on complete course to mark the course as complete.</p>
              </div>
              <div ref={chaptersContainerRef} className="max-h-96 overflow-y-auto">
                {chaptersList.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    onClick={() => handleChapterClick(chapter)}
                    className={`flex w-full items-center justify-between border-b border-gray-100 px-6 py-4 transition-colors last:border-0 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700 ${
                      currentChapter?.id === chapter.id
                        ? darkMode
                          ? "border-[#10ac8b] bg-[#10ac8b]/20"
                          : "border-[#10ac8b] bg-[#10ac8b]/10"
                        : currentTime >= chapter.timestamp && currentTime < chapter.timestamp + chapter.duration
                          ? darkMode
                            ? "bg-gray-700"
                            : "bg-gray-50"
                          : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
                          completedChapters.includes(chapter.id)
                            ? "bg-green-500 text-white"
                            : currentChapter?.id === chapter.id
                              ? "bg-[#10ac8b] text-white"
                              : currentTime >= chapter.timestamp && currentTime < chapter.timestamp + chapter.duration
                                ? "bg-[#10ac8b] text-white"
                                : darkMode
                                  ? "bg-gray-700 text-gray-400"
                                  : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {completedChapters.includes(chapter.id) ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : currentChapter?.id === chapter.id ? (
                          <Video className="h-4 w-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="text-left">
                        <p
                          className={`font-medium ${darkMode ? "text-white" : "text-gray-900"} ${currentChapter?.id === chapter.id ? "text-[#10ac8b]" : ""}`}
                        >
                          {chapter.title}
                        </p>
                        <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>{formatTime(chapter.duration)}</p>
                      </div>
                    </div>
                    {currentChapter?.id === chapter.id && (
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 animate-pulse rounded-full bg-[#10ac8b]"></div>
                        <ChevronRight className="h-4 w-4 text-[#10ac8b]" />
                      </div>
                    )}
                    {currentChapter?.id !== chapter.id && <ChevronRight className="h-4 w-4 text-gray-400" />}
                  </button>
                ))}
                {loadingChapters || isFetching ? (
                  <div className="p-4 text-center">
                    <div className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-[#10ac8b]"></div>
                    <span className="ml-2">Loading...</span>
                  </div>
                ) : null}
                {!hasMore && chaptersList.length > 0 && <div className="p-4 text-center text-gray-400">No more chapters</div>}
                {hasMore && !loadingChapters && !isFetching && (
                  <button
                    onClick={() => {
                      console.log("Manual load more clicked");
                      setLoadingChapters(true);
                      setPage((prev) => prev + 1);
                    }}
                    className="w-full p-4 text-center text-[#10ac8b] hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Load More Chapters
                  </button>
                )}
              </div>
            </div>

            {/* Bookmarks */}
            {bookmarkedTimestamps.length > 0 && (
              <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-6 shadow-sm`}>
                <h3 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Bookmarks</h3>
                <div className="space-y-2">
                  {bookmarkedTimestamps.map((timestamp, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between rounded-lg p-3 ${darkMode ? "bg-gray-700" : "bg-gray-50"}`}
                    >
                      <button
                        onClick={() => jumpToTimestamp(timestamp)}
                        className="flex items-center gap-2 text-sm text-[#10ac8b] hover:underline"
                      >
                        <Bookmark className="h-4 w-4" />
                        {formatTime(timestamp)}
                      </button>
                      <button
                        onClick={() => removeBookmark(timestamp)}
                        className={`rounded p-1 hover:bg-gray-200 dark:hover:bg-gray-600 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Videos */}
            {false && (
              <div className={`${darkMode ? "bg-gray-800" : "bg-white"} rounded-xl p-6 shadow-sm`}>
                <h3 className={`mb-4 text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Related Videos</h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`flex cursor-pointer gap-3 rounded-lg p-3 transition-colors ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-50"}`}
                    >
                      <div className="flex h-16 w-24 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700">
                        <Video className="h-8 w-8 text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className={`mb-1 text-sm font-medium ${darkMode ? "text-white" : "text-gray-900"}`}>React Performance Tips</h4>
                        <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>15:32 • 2.3k views</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
