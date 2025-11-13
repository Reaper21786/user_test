import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Maximize,
  Settings,
  FileText,
  MessageSquare,
  BookOpen,
  Download,
  Share2,
  ChevronRight,
  ChevronDown,
  Clock,
  CheckCircle,
  Lock,
  Star,
  ThumbsUp,
  Flag,
  Bookmark,
  Edit3,
  Search,
  Filter,
  Menu,
  X,
  AlertCircle,
  Award,
  BarChart3,
  Users,
  Reply,
  Heart,
  MoreVertical,
  Zap,
  Target,
  TrendingUp,
  PlayCircle,
  Circle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Subtitles,
  Languages,
  HelpCircle,
  ClipboardList,
  PenTool,
  FileDown,
  Calendar,
  User,
  Hash,
  List,
  Grid,
  Lightbulb,
  Brain,
  Coffee,
  Moon,
  Sun
} from "lucide-react";

// Video Player Component
const VideoPlayer = ({ video, onVideoEnd }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [quality, setQuality] = useState("1080p");
  const [showSubtitles, setShowSubtitles] = useState(true);
  const videoRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSkip = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000);
  };

  return (
    <div
      className="group relative overflow-hidden rounded-xl bg-black"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        className="h-full w-full"
        src={video.url}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={onVideoEnd}
      />

      {/* Video Controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Top Controls */}
            <div className="absolute left-0 right-0 top-0 flex items-center justify-between p-4">
              <h3 className="font-medium text-white">{video.title}</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSubtitles(!showSubtitles)}
                  className={`rounded-lg p-2 transition-colors ${
                    showSubtitles ? "bg-white/20 text-white" : "text-white/60 hover:text-white"
                  }`}
                >
                  <Subtitles className="h-5 w-5" />
                </button>
                <button className="p-2 text-white/60 transition-colors hover:text-white">
                  <Languages className="h-5 w-5" />
                </button>
                <button className="p-2 text-white/60 transition-colors hover:text-white">
                  <Settings className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Center Play Button */}
            {!isPlaying && (
              <button
                onClick={handlePlayPause}
                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-colors hover:bg-white/30"
              >
                <Play className="ml-1 h-10 w-10 text-white" fill="white" />
              </button>
            )}

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="relative h-1 cursor-pointer overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-brand-primary"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-xs text-white/80">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={handlePlayPause} className="rounded-lg p-2 transition-colors hover:bg-white/20">
                    {isPlaying ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-white" fill="white" />}
                  </button>
                  <button onClick={() => handleSkip(-10)} className="rounded-lg p-2 transition-colors hover:bg-white/20">
                    <SkipBack className="h-5 w-5 text-white" />
                  </button>
                  <button onClick={() => handleSkip(10)} className="rounded-lg p-2 transition-colors hover:bg-white/20">
                    <SkipForward className="h-5 w-5 text-white" />
                  </button>
                  <button className="rounded-lg p-2 transition-colors hover:bg-white/20">
                    <Volume2 className="h-5 w-5 text-white" />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={playbackRate}
                    onChange={(e) => {
                      const rate = parseFloat(e.target.value);
                      setPlaybackRate(rate);
                      if (videoRef.current) {
                        videoRef.current.playbackRate = rate;
                      }
                    }}
                    className="rounded border border-white/20 bg-transparent px-2 py-1 text-sm text-white"
                  >
                    <option value="0.5">0.5x</option>
                    <option value="0.75">0.75x</option>
                    <option value="1">1x</option>
                    <option value="1.25">1.25x</option>
                    <option value="1.5">1.5x</option>
                    <option value="2">2x</option>
                  </select>
                  <select
                    value={quality}
                    onChange={(e) => setQuality(e.target.value)}
                    className="rounded border border-white/20 bg-transparent px-2 py-1 text-sm text-white"
                  >
                    <option value="1080p">1080p</option>
                    <option value="720p">720p</option>
                    <option value="480p">480p</option>
                    <option value="360p">360p</option>
                  </select>
                  <button className="rounded-lg p-2 transition-colors hover:bg-white/20">
                    <Maximize className="h-5 w-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Lesson Sidebar Component
const LessonSidebar = ({ sections, currentLesson, onLessonSelect, isOpen, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState([0]);

  const toggleSection = (index) => {
    setExpandedSections((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  const calculateProgress = (section) => {
    const completed = section.lessons.filter((l) => l.isCompleted).length;
    return (completed / section.lessons.length) * 100;
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button onClick={onToggle} className="fixed left-4 top-20 z-50 rounded-lg bg-white p-2 shadow-lg lg:hidden">
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Sidebar */}
      <motion.div
        className={`fixed left-0 top-0 z-40 h-screen w-80 overflow-y-auto border-r border-gray-200 bg-white lg:relative lg:h-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } transition-transform`}
      >
        <div className="border-b border-gray-200 p-4">
          <h3 className="font-semibold text-gray-800">Course Content</h3>
          <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
            <span>12 sections • 68 lectures</span>
            <span>8h 45m total</span>
          </div>
        </div>

        <div className="space-y-3 p-4">
          {sections.map((section, sectionIdx) => (
            <div key={sectionIdx} className="overflow-hidden rounded-lg border border-gray-200">
              <button
                onClick={() => toggleSection(sectionIdx)}
                className="flex w-full items-center justify-between bg-gray-50 px-4 py-3 transition-colors hover:bg-gray-100"
              >
                <div className="flex items-center gap-3 text-left">
                  <ChevronDown
                    className={`h-4 w-4 text-gray-600 transition-transform ${expandedSections.includes(sectionIdx) ? "rotate-180" : ""}`}
                  />
                  <div>
                    <h4 className="font-medium text-gray-800">
                      Section {sectionIdx + 1}: {section.title}
                    </h4>
                    <p className="mt-1 text-xs text-gray-600">
                      {section.lessons.length} lectures • {section.duration}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="mb-1 text-xs text-gray-600">
                    {section.lessons.filter((l) => l.isCompleted).length}/{section.lessons.length}
                  </div>
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-200">
                    <div className="h-full bg-brand-primary transition-all" style={{ width: `${calculateProgress(section)}%` }} />
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {expandedSections.includes(sectionIdx) && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <div className="bg-white">
                      {section.lessons.map((lesson, lessonIdx) => (
                        <button
                          key={lessonIdx}
                          onClick={() => onLessonSelect(lesson)}
                          className={`flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 transition-colors hover:bg-gray-50 ${
                            currentLesson?.id === lesson.id ? "border-l-4 border-l-brand-primary bg-brand-primary/5" : ""
                          }`}
                        >
                          <div className="flex-shrink-0">
                            {lesson.isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : lesson.isLocked ? (
                              <Lock className="h-5 w-5 text-gray-400" />
                            ) : currentLesson?.id === lesson.id ? (
                              <PlayCircle className="h-5 w-5 text-brand-primary" />
                            ) : (
                              <Circle className="h-5 w-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1 text-left">
                            <h5 className={`text-sm ${lesson.isLocked ? "text-gray-400" : "text-gray-800"}`}>
                              {lessonIdx + 1}. {lesson.title}
                            </h5>
                            <div className="mt-1 flex items-center gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <PlayCircle className="h-3 w-3" />
                                {lesson.duration}
                              </span>
                              {lesson.hasResources && (
                                <span className="flex items-center gap-1">
                                  <FileText className="h-3 w-3" />
                                  Resources
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
};

// Tab Navigation Component
const TabNavigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: "overview", label: "Overview", icon: BookOpen },
    { id: "transcript", label: "Transcript", icon: FileText },
    { id: "notes", label: "Notes", icon: PenTool },
    { id: "discussion", label: "Discussion", icon: MessageSquare },
    { id: "resources", label: "Resources", icon: Download },
    { id: "quiz", label: "Quiz", icon: ClipboardList }
  ];

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="flex items-center gap-1 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
              activeTab === tab.id ? "bg-brand-primary text-white" : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
            }`}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Transcript Component
const TranscriptSection = ({ transcript }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [autoScroll, setAutoScroll] = useState(true);

  return (
    <div className="rounded-lg bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Transcript</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              autoScroll ? "bg-brand-primary text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Auto-scroll
          </button>
          <button className="p-2 text-gray-600 transition-colors hover:text-gray-800">
            <Download className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search in transcript..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          />
        </div>
      </div>

      <div className="max-h-96 space-y-4 overflow-y-auto">
        {transcript.map((item, idx) => (
          <div
            key={idx}
            className={`flex cursor-pointer gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50 ${
              item.isActive ? "border-l-4 border-l-brand-primary bg-brand-primary/5" : ""
            }`}
          >
            <span className="text-sm font-medium text-gray-500">{item.timestamp}</span>
            <p className="flex-1 text-gray-700">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Notes Component
const NotesSection = ({ notes, onSaveNote }) => {
  const [noteContent, setNoteContent] = useState("");
  const [selectedTimestamp, setSelectedTimestamp] = useState(null);

  return (
    <div className="rounded-lg bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">My Notes</h3>
        <button className="text-sm font-medium text-brand-primary hover:text-brand-secondary">Download All Notes</button>
      </div>

      <div className="mb-6">
        <div className="mb-3 flex items-center gap-3">
          <button
            onClick={() => setSelectedTimestamp("2:45")}
            className="rounded-lg bg-brand-primary/10 px-3 py-1.5 text-sm font-medium text-brand-primary transition-colors hover:bg-brand-primary/20"
          >
            <Clock className="mr-1 inline h-4 w-4" />
            Add timestamp
          </button>
          {selectedTimestamp && <span className="text-sm text-gray-600">@ {selectedTimestamp}</span>}
        </div>
        <textarea
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
          placeholder="Take a note..."
          className="w-full resize-none rounded-lg border border-gray-200 p-3 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          rows={4}
        />
        <div className="mt-3 flex items-center justify-end gap-3">
          <button className="px-4 py-2 text-gray-600 transition-colors hover:text-gray-800">Cancel</button>
          <button
            onClick={() => onSaveNote(noteContent, selectedTimestamp)}
            className="rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary"
          >
            Save Note
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {notes.map((note, idx) => (
          <div key={idx} className="rounded-lg bg-gray-50 p-4">
            <div className="mb-2 flex items-start justify-between">
              <span className="text-sm font-medium text-brand-primary">{note.timestamp}</span>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
            <p className="text-gray-700">{note.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Discussion Component
const DiscussionSection = ({ discussions }) => {
  const [newComment, setNewComment] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  return (
    <div className="rounded-lg bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">Discussion</h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="popular">Most popular</option>
        </select>
      </div>

      <div className="mb-6">
        <div className="flex gap-3">
          <img src="https://via.placeholder.com/40" alt="User" className="h-10 w-10 rounded-full" />
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add to the discussion..."
              className="w-full resize-none rounded-lg border border-gray-200 p-3 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              rows={3}
            />
            <div className="mt-3 flex items-center justify-end gap-3">
              <button className="px-4 py-2 text-gray-600 transition-colors hover:text-gray-800">Cancel</button>
              <button className="rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary">
                Post Comment
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {discussions.map((comment, idx) => (
          <div key={idx} className="border-b border-gray-100 pb-4 last:border-0">
            <div className="flex gap-3">
              <img src={comment.avatar} alt={comment.author} className="h-10 w-10 rounded-full" />
              <div className="flex-1">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-800">{comment.author}</h4>
                    <p className="text-xs text-gray-500">{comment.timestamp}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </div>
                <p className="mb-3 text-gray-700">{comment.content}</p>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-brand-primary">
                    <ThumbsUp className="h-4 w-4" />
                    <span>{comment.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-brand-primary">
                    <Reply className="h-4 w-4" />
                    <span>Reply</span>
                  </button>
                </div>

                {comment.replies && comment.replies.length > 0 && (
                  <div className="ml-8 mt-4 space-y-3">
                    {comment.replies.map((reply, replyIdx) => (
                      <div key={replyIdx} className="flex gap-3">
                        <img src={reply.avatar} alt={reply.author} className="h-8 w-8 rounded-full" />
                        <div className="flex-1">
                          <div className="mb-1 flex items-center gap-2">
                            <h5 className="text-sm font-medium text-gray-800">{reply.author}</h5>
                            <span className="text-xs text-gray-500">{reply.timestamp}</span>
                          </div>
                          <p className="text-sm text-gray-700">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Resources Component
const ResourcesSection = ({ resources }) => {
  return (
    <div className="rounded-lg bg-white p-6">
      <h3 className="mb-4 text-lg font-semibold text-gray-800">Lesson Resources</h3>

      <div className="space-y-3">
        {resources.map((resource, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-4 transition-colors hover:border-brand-primary/30"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  resource.type === "pdf"
                    ? "bg-red-100 text-red-600"
                    : resource.type === "doc"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-green-100 text-green-600"
                }`}
              >
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{resource.title}</h4>
                <p className="text-sm text-gray-600">
                  {resource.size} • {resource.type.toUpperCase()}
                </p>
              </div>
            </div>
            <button className="rounded-lg p-2 text-brand-primary transition-colors hover:bg-brand-primary/10">
              <Download className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export function VideoLessonsPage() {
  const { courseId, dayNumber } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [currentLesson, setCurrentLesson] = useState(null);

  // Sample data
  const courseSections = [
    {
      title: "Introduction to Ancient India",
      duration: "1h 15m",
      lessons: [
        {
          id: 1,
          title: "Course Introduction & Study Strategy",
          duration: "12:30",
          isCompleted: true,
          hasResources: true,
          videoUrl: "/sample-video.mp4"
        },
        {
          id: 2,
          title: "Overview of Indian History Timeline",
          duration: "18:45",
          isCompleted: true,
          hasResources: true,
          videoUrl: "/sample-video.mp4"
        },
        {
          id: 3,
          title: "Sources of Ancient Indian History",
          duration: "22:15",
          isCompleted: false,
          hasResources: true,
          videoUrl: "/sample-video.mp4",
          isCurrent: true
        },
        {
          id: 4,
          title: "Archaeological Evidence & Excavations",
          duration: "19:30",
          isCompleted: false,
          hasResources: false,
          videoUrl: "/sample-video.mp4"
        },
        {
          id: 5,
          title: "Literary Sources - Vedas & Epics",
          duration: "25:00",
          isCompleted: false,
          hasResources: true,
          isLocked: true
        }
      ]
    },
    {
      title: "Indus Valley Civilization",
      duration: "2h 30m",
      lessons: [
        {
          id: 6,
          title: "Discovery & Excavation Sites",
          duration: "20:00",
          isCompleted: false,
          hasResources: true,
          isLocked: true
        },
        {
          id: 7,
          title: "Town Planning & Architecture",
          duration: "28:30",
          isCompleted: false,
          hasResources: true,
          isLocked: true
        },
        {
          id: 8,
          title: "Social & Economic Life",
          duration: "25:15",
          isCompleted: false,
          hasResources: false,
          isLocked: true
        }
      ]
    }
  ];

  // Set initial current lesson
  useEffect(() => {
    const currentLessonData = courseSections[0].lessons.find((l) => l.isCurrent) || courseSections[0].lessons[0];
    setCurrentLesson(currentLessonData);
  }, []);

  const handleLessonSelect = (lesson) => {
    if (!lesson.isLocked) {
      setCurrentLesson(lesson);
    }
  };

  const handleVideoEnd = () => {
    // Mark current lesson as completed and move to next
    console.log("Video ended");
  };

  // Sample transcript data
  const transcript = [
    { timestamp: "0:00", text: "Welcome to this comprehensive course on Ancient Indian History.", isActive: false },
    {
      timestamp: "0:15",
      text: "In this lesson, we will explore the various sources that historians use to understand ancient India.",
      isActive: false
    },
    {
      timestamp: "0:30",
      text: "These sources can be broadly classified into two categories: Archaeological and Literary sources.",
      isActive: true
    },
    { timestamp: "0:45", text: "Archaeological sources include inscriptions, coins, monuments, and artifacts.", isActive: false },
    { timestamp: "1:00", text: "Literary sources comprise of religious texts, secular literature, and foreign accounts.", isActive: false }
  ];

  // Sample notes
  const notes = [
    { timestamp: "2:45", content: "Important: Archaeological sources provide tangible evidence of ancient civilizations." },
    { timestamp: "5:30", content: "Remember to review the Vedic texts mentioned in this section for the exam." }
  ];

  // Sample discussions
  const discussions = [
    {
      id: 1,
      author: "Priya Sharma",
      avatar: "https://via.placeholder.com/40",
      timestamp: "2 hours ago",
      content: "Can someone explain the difference between primary and secondary sources in more detail?",
      likes: 5,
      replies: [
        {
          author: "Rahul Kumar",
          avatar: "https://via.placeholder.com/32",
          timestamp: "1 hour ago",
          content: "Primary sources are original documents from the time period, while secondary sources analyze primary sources."
        }
      ]
    },
    {
      id: 2,
      author: "Amit Patel",
      avatar: "https://via.placeholder.com/40",
      timestamp: "5 hours ago",
      content: "The explanation about inscriptions was really helpful. Thanks for the detailed examples!",
      likes: 12,
      replies: []
    }
  ];

  // Sample resources
  const resources = [
    { title: "Ancient India Sources - Summary Notes", type: "pdf", size: "2.4 MB" },
    { title: "Archaeological Sites Map", type: "pdf", size: "5.1 MB" },
    { title: "Recommended Reading List", type: "doc", size: "156 KB" },
    { title: "Practice Questions - Sources of History", type: "pdf", size: "890 KB" }
  ];

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-64px)]">
        {/* Lesson Sidebar */}
        <LessonSidebar
          sections={courseSections}
          currentLesson={currentLesson}
          onLessonSelect={handleLessonSelect}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Video Player Section */}
          {currentLesson && (
            <div className="bg-black">
              <div className="mx-auto max-w-6xl">
                <VideoPlayer
                  video={{
                    url: currentLesson.videoUrl,
                    title: currentLesson.title
                  }}
                  onVideoEnd={handleVideoEnd}
                />
              </div>
            </div>
          )}

          {/* Lesson Info Bar */}
          <div className="border-b border-gray-200 bg-white px-6 py-4">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-gray-800">{currentLesson?.title}</h1>
                <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Day {dayNumber}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {currentLesson?.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    1,234 students
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button className="p-2 text-gray-600 transition-colors hover:text-gray-800">
                  <Bookmark className="h-5 w-5" />
                </button>
                <button className="p-2 text-gray-600 transition-colors hover:text-gray-800">
                  <Share2 className="h-5 w-5" />
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary">
                  <CheckCircle className="h-4 w-4" />
                  Mark as Complete
                </button>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Tab Content */}
          <div className="mx-auto max-w-6xl p-6">
            {activeTab === "overview" && (
              <div className="rounded-lg bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-800">Lesson Overview</h3>
                <div className="prose max-w-none text-gray-700">
                  <p>
                    In this lesson, we explore the various sources that historians use to reconstruct and understand ancient Indian history.
                    Understanding these sources is crucial for UPSC preparation as questions often test your knowledge of how we know what
                    we know about ancient India.
                  </p>

                  <h4 className="text-md mb-2 mt-4 font-semibold">What you'll learn:</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Different types of historical sources</li>
                    <li>Archaeological evidence and its importance</li>
                    <li>Literary sources - religious and secular texts</li>
                    <li>Foreign accounts and their reliability</li>
                    <li>Methods of dating historical events</li>
                  </ul>

                  <h4 className="text-md mb-2 mt-4 font-semibold">Key Points for UPSC:</h4>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Questions on sources appear in both Prelims and Mains</li>
                    <li>Focus on inscriptions - especially Ashokan edicts</li>
                    <li>Understand the limitations of each type of source</li>
                    <li>Remember important archaeological sites and their findings</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "transcript" && <TranscriptSection transcript={transcript} />}

            {activeTab === "notes" && (
              <NotesSection notes={notes} onSaveNote={(content, timestamp) => console.log("Save note:", content, timestamp)} />
            )}

            {activeTab === "discussion" && <DiscussionSection discussions={discussions} />}

            {activeTab === "resources" && <ResourcesSection resources={resources} />}

            {activeTab === "quiz" && (
              <div className="rounded-lg bg-white p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-800">Lesson Quiz</h3>
                <p className="mb-6 text-gray-600">Test your understanding of this lesson with a quick quiz.</p>
                <button className="rounded-lg bg-brand-primary px-6 py-3 text-white transition-colors hover:bg-brand-secondary">
                  Start Quiz (10 questions)
                </button>
              </div>
            )}
          </div>

          {/* Next/Previous Navigation */}
          <div className="mx-auto max-w-6xl px-6 pb-6">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <button className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-800">
                <ArrowLeft className="h-5 w-5" />
                <span>Previous Lesson</span>
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary">
                <span>Next Lesson</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
