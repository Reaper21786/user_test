import { getContentTypeFromMime } from "@/utils/Constants";
import { ROUTES } from "@/utils/RoutesPath";
import { skipToken } from "@reduxjs/toolkit/query";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Bookmark,
  Bot,
  Brain,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudOff,
  Download,
  Eye,
  FileText,
  Flame,
  Grid,
  Headphones,
  Home,
  Image,
  Layers,
  List,
  Lock,
  Menu,
  MessageSquare,
  Paperclip,
  Play,
  Route,
  Star,
  Target,
  TrendingUp,
  Trophy,
  Video,
  X,
  Zap
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { useGetSubtopicContentBySubtopicIdQuery, useGetSubtopicsByTopicIdQuery } from "../redux/apiService/syllabusService";

interface SubtopicContent {
  id: string;
  title: string;
  fileName?: string;
  description?: string;
  filePath?: string;
  fileMimeType?: string;
  fileSizeMb?: string;
  durationInMinutes?: number;
  contentType?: {
    name: string;
    description: string;
  };
  type?: "video" | "document" | "quiz" | "interactive" | "audio" | "practice";
  duration?: string;
  completed?: boolean;
  url?: string;
  thumbnailUrl?: string;
}

export function ModuleContentPage() {
  const params = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [limit] = useState(10);
  const [searchParams, setSearchParams] = useSearchParams();

  // Get active subtopic and topicTitle from URL or fallback to state
  const activeSubtopic = searchParams.get("subtopic");
  const topicTitle = searchParams.get("topicTitle") || state?.topicTitle;

  // Function to update the active subtopic in URL
  const setActiveSubtopic = (subtopicId: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("subtopic", subtopicId);
    // Also preserve topicTitle in URL if it exists
    if (topicTitle) {
      newParams.set("topicTitle", topicTitle);
    }
    setSearchParams(newParams);
  };

  // Function to set topicTitle in URL if it's not already there
  const setTopicTitleInUrl = (title: string) => {
    if (!searchParams.get("topicTitle")) {
      const newParams = new URLSearchParams(searchParams);
      newParams.set("topicTitle", title);
      if (activeSubtopic) {
        newParams.set("subtopic", activeSubtopic);
      }
      setSearchParams(newParams);
    }
  };

  const [page, setPage] = useState(1);

  // Additional state variables for enhanced UI
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [contentFilter, setContentFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"default" | "duration" | "difficulty" | "xp">("default");
  const [showPath, setShowPath] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  // Fetch subtopics from API
  const { data: subtopicsResponse, isLoading: subtopicsLoading } = useGetSubtopicsByTopicIdQuery({
    topicId: params.topicId!,
    limit,
    page
  });
  const subtopics: any[] = Array.isArray(subtopicsResponse?.data?.rows) ? subtopicsResponse.data.rows : [];
  const totalCount = subtopicsResponse?.data?.count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  // Log each subtopic with locking info
  subtopics.forEach((subtopic, index) => {
    const isDisabled = state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime;
  });

  // Set first subtopic as selected by default if none is selected or if selected one doesn't exist
  useEffect(() => {
    if (subtopics.length > 0) {
      if (!activeSubtopic) {
        // No subtopic selected, set first one
        setActiveSubtopic(subtopics[0].id);
      } else {
        // Check if current active subtopic exists in the list
        const exists = subtopics.some((subtopic) => subtopic.id === activeSubtopic);
        if (!exists) {
          // Selected subtopic doesn't exist, set first one
          setActiveSubtopic(subtopics[0].id);
        }
      }
    }
  }, [subtopics, activeSubtopic, setActiveSubtopic]);

  // Set topicTitle in URL if it's available from state but not in search params
  useEffect(() => {
    if (state?.topicTitle && !searchParams.get("topicTitle")) {
      setTopicTitleInUrl(state.topicTitle);
    }
  }, [state?.topicTitle, searchParams, setTopicTitleInUrl]);

  // Fetch content for the selected subtopic
  const { data: subtopicContentResponse, isLoading: contentLoading } = useGetSubtopicContentBySubtopicIdQuery(
    activeSubtopic ? { contentId: activeSubtopic, page, limit } : skipToken
  );
  const subtopicContent: any[] = Array.isArray(subtopicContentResponse?.data?.rows) ? subtopicContentResponse.data.rows : [];

  const getContentIcon = (content: any) => {
    const type = getContentTypeFromMime(content.fileMimeType);

    switch (type) {
      case "video":
        return Video;
      case "image":
        return Image;
      case "audio":
        return Headphones;
      case "document":
        return FileText;
      case "quiz":
        return Target;
      case "interactive":
        return Brain;
      case "practice":
        return BookOpen;
      default:
        return FileText;
    }
  };

  const formatDuration = (durationInMinutes: number | undefined): string => {
    if (!durationInMinutes) return "";

    if (durationInMinutes < 60) {
      return `${durationInMinutes} min`;
    } else {
      const hours = Math.floor(durationInMinutes / 60);
      const minutes = durationInMinutes % 60;
      return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
    }
  };

  const isVideoFile = (filePath: string, mimeType?: string): boolean => {
    if (mimeType) {
      return mimeType.startsWith("video/");
    }
    const videoExtensions = [".mp4", ".avi", ".mov", ".wmv", ".flv", ".webm", ".mkv", ".m4v"];
    return videoExtensions.some((ext) => filePath.toLowerCase().endsWith(ext));
  };

  const getFilteredContent = (content: any[]) => {
    if (!content) return [];

    let filtered = content;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.tags?.some((tag: string) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Apply content type filter
    if (contentFilter !== "all") {
      filtered = filtered.filter((item) => {
        const type = getContentTypeFromMime(item.fileMimeType);
        return type === contentFilter;
      });
    }

    // Apply difficulty filter
    if (difficultyFilter !== "all") {
      filtered = filtered.filter((item) => item.difficulty === difficultyFilter);
    }

    // Apply sorting
    if (sortBy === "duration") {
      filtered.sort((a, b) => (a.durationInMinutes || 0) - (b.durationInMinutes || 0));
    } else if (sortBy === "difficulty") {
      const difficultyOrder = { easy: 1, medium: 2, hard: 3 };
      filtered.sort(
        (a, b) =>
          (difficultyOrder[a.difficulty as keyof typeof difficultyOrder] || 0) -
          (difficultyOrder[b.difficulty as keyof typeof difficultyOrder] || 0)
      );
    } else if (sortBy === "xp") {
      filtered.sort((a, b) => (b.xpReward || 0) - (a.xpReward || 0));
    }

    return filtered;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-green-100 text-green-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleContentClick = (content: any) => {
    // Prevent content click if download is in progress
    if (isDownloading) {
      return;
    }

    const contentType = getContentTypeFromMime(content.fileMimeType);

    if (contentType === "video" || (content.filePath && isVideoFile(content.filePath, content.fileMimeType))) {
      // Handle video content - navigate to VideoLearningPage
      navigate(ROUTES.videoLearning, {
        state: {
          content: content,
          subjectId: params.subjectId,
          topicId: params.topicId,
          topicTitle: topicTitle,
          syllabusContentMaterialId: activeSubtopic
        }
      });
    } else if (contentType === "document" || content.filePath) {
      // For PDF and other documents, navigate to DocumentLearningPage
      navigate(ROUTES.documentLearning, {
        state: {
          content: content,
          subjectId: params.subjectId,
          topicId: params.topicId,
          topicTitle: topicTitle,
          syllabusContentMaterialId: activeSubtopic
        }
      });
    } else {
      // For other content types, navigate to VideoLearningPage
      navigate(ROUTES.videoLearning, {
        state: {
          content: content,
          subjectId: params.subjectId,
          topicId: params.topicId,
          topicTitle: topicTitle,
          syllabusContentMaterialId: activeSubtopic
        }
      });
    }
  };

  const handleDownload = async (content: SubtopicContent, event: React.MouseEvent) => {
    event.stopPropagation();
    event.preventDefault();

    if (content.filePath) {
      setIsDownloading(true);

      try {
        // Fetch the file as a blob to force download
        const response = await fetch(content.filePath);
        const blob = await response.blob();

        // Create a blob URL
        const blobUrl = window.URL.createObjectURL(blob);

        // Create a temporary link element
        const link = document.createElement("a");
        link.href = blobUrl;

        // Set download attribute with filename and proper extension
        const fileName = content.title || content.fileName || "download";
        const extension = content.filePath.split(".").pop() || "";
        const downloadFileName = fileName.includes(".") ? fileName : `${fileName}.${extension}`;
        link.download = downloadFileName;

        // Force download by setting the link style to be hidden
        link.style.display = "none";

        // Append to DOM, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up the blob URL
        window.URL.revokeObjectURL(blobUrl);
      } catch (error) {
        console.error("Download failed:", error);
        // Fallback to simple download
        const link = document.createElement("a");
        link.href = content.filePath;
        link.download = content.title || content.fileName || "download";
        link.click();
      }

      // Reset download state after a short delay
      setTimeout(() => {
        setIsDownloading(false);
      }, 1000);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex h-full flex-col">
        {/* Enhanced Header with Modern LMS Features */}
        <div className="-mx-8 -mt-8 mb-6 flex-shrink-0 border-b border-gray-200 bg-white">
          <div className="px-8 py-4">
            {/* Top Bar */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate("/syllabus")}
                  className="rounded-lg p-2 transition-all hover:bg-gray-100"
                >
                  <ArrowLeft className="h-5 w-5 text-gray-600" />
                </motion.button>

                {/* Mobile Menu Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowMobileSidebar(!showMobileSidebar)}
                  className="rounded-lg p-2 transition-all hover:bg-gray-200 lg:hidden"
                >
                  <Menu className="h-5 w-5 text-gray-600" />
                </motion.button>

                {/* Breadcrumb Navigation */}
                <nav className="hidden items-center gap-2 text-sm sm:flex">
                  <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
                    <Home className="h-4 w-4" />
                  </Link>
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                  <Link to="/syllabus" className="text-gray-600 hover:text-gray-900">
                    Syllabus
                  </Link>
                  <ChevronRight className="h-4 w-4 text-gray-600" />
                  <span className="truncate font-medium text-gray-900">{topicTitle}</span>
                </nav>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {/* Offline Mode Indicator */}
                {/* {offlineMode && (
                  <div className="flex items-center gap-2 rounded-lg bg-yellow-100 px-3 py-1.5">
                    <WifiOff className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm text-yellow-700">Offline Mode</span>
                  </div>
                )} */}

                {/* Language Selector */}
                {/* <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="rounded-lg bg-white px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी</option>
                  <option value="ta">தமிழ்</option>
                </select> */}

                {/* Focus Mode */}
                {/* <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFocusMode(!focusMode)}
                  className={`rounded-lg p-2 transition-all ${focusMode ? "bg-purple-100 text-purple-600" : "hover:bg-gray-100"}`}
                >
                  <Eye className="h-5 w-5" />
                </motion.button> */}

                {/* Notifications */}
                {/* <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative rounded-lg p-2 transition-all hover:bg-gray-100"
                >
                  <Bell className="h-5 w-5 text-gray-600" />
                  {notifications.length > 0 && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-500" />}
                </motion.button> */}

                {/* Settings */}
                {/* <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSettings(!showSettings)}
                  className="rounded-lg p-2 transition-all hover:bg-gray-100"
                >
                  <Settings className="h-5 w-5 text-gray-600" />
                </motion.button> */}
              </div>
            </div>

            {/* Course Info and Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{topicTitle}</h1>
                  <p className="text-gray-600">
                    {activeSubtopic && (
                      <>
                        <span className="font-semibold text-indigo-700">
                          {subtopics.find((s) => s.id === activeSubtopic)?.subTopic?.name}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Enhanced Stats Display */}
              <div className="flex items-center gap-4">
                {/* Study Streak with Animation */}
                {false && (
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex items-center gap-2 rounded-lg border border-orange-200 bg-gradient-to-r from-orange-50 to-red-50 px-4 py-2"
                  >
                    <Flame className="h-5 w-5 text-orange-500" />
                    <span className="font-bold text-orange-600">7</span>
                    <span className="text-sm text-orange-600">day streak</span>
                  </motion.div>
                )}

                {/* XP Progress with Level */}
                {false && (
                  <div className="flex items-center gap-3 rounded-lg border border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50 px-4 py-2">
                    <div className="relative">
                      <Trophy className="h-8 w-8 text-purple-600" />
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-purple-600 text-xs font-bold text-gray-900">
                        5
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-purple-900">Level 5 Scholar</div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "60%" }}
                            className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                          />
                        </div>
                        <span className="text-xs text-gray-600">300/500 XP</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                {false && (
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowPath(!showPath)}
                      className="group rounded-lg p-2 transition-all hover:bg-gray-100"
                      title="Learning Path"
                    >
                      <Route className="h-5 w-5 text-gray-600 group-hover:text-indigo-600" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAnalytics(!showAnalytics)}
                      className="group rounded-lg p-2 transition-all hover:bg-gray-100"
                      title="Analytics"
                    >
                      <BarChart3 className="h-5 w-5 text-gray-600 group-hover:text-indigo-600" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAchievements(!showAchievements)}
                      className="group rounded-lg p-2 transition-all hover:bg-gray-100"
                      title="Achievements"
                    >
                      <Award className="h-5 w-5 text-gray-600 group-hover:text-indigo-600" />
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAIAssistant(!showAIAssistant)}
                      className={`rounded-lg p-2 transition-all ${showAIAssistant ? "bg-indigo-600 text-white" : "hover:bg-gray-100"}`}
                    >
                      <Bot className="h-5 w-5" />
                    </motion.button>
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced Progress Section */}
            <div className="mt-4 space-y-3">
              {/* Overall Progress */}
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">Overall Progress</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-brand-primary">
                      {subtopics.length > 0
                        ? subtopics.reduce((acc, s) => acc + (Number(s.readTime / s.totalTime) * 100 || 0), 0) / subtopics.length
                        : 0}
                      %
                    </span>
                    <span className="text-xs text-gray-600">(0/500 XP)</span>
                  </div>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-gray-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${subtopics.length > 0 ? subtopics.reduce((acc, s) => acc + (Number(s.readTime / s.totalTime) * 100 || 0), 0) / subtopics.length : 0}%`
                    }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-primary"
                  >
                    <div className="absolute inset-0 animate-pulse bg-white/20" />
                  </motion.div>
                </div>
              </div>

              {/* Learning Velocity */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-500" />
                  <span className="text-gray-600">Learning Velocity</span>
                </div>
                <span className="font-medium text-green-600">0% this week</span>
              </div>

              {/* Time Spent */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span className="text-gray-600">Total Study Time</span>
                </div>
                <span className="font-medium text-gray-900">0h 00m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex min-h-0 flex-1">
          {/* Enhanced Left Sidebar - Module Navigation */}
          <motion.div
            initial={{ width: sidebarCollapsed ? 80 : 320 }}
            animate={{ width: sidebarCollapsed ? 80 : 320 }}
            transition={{ duration: 0.3 }}
            className="flex hidden h-full flex-shrink-0 flex-col border-r border-gray-200 bg-white/50 lg:flex"
          >
            {/* Sidebar Header */}
            <div className="border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h2 className={`text-lg font-bold text-gray-900 ${sidebarCollapsed ? "hidden" : ""}`}>Course Modules</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="rounded-lg p-1.5 transition-all hover:bg-gray-100"
                >
                  {sidebarCollapsed ? (
                    <ChevronRight className="h-5 w-5 text-gray-600" />
                  ) : (
                    <ChevronLeft className="h-5 w-5 text-gray-600" />
                  )}
                </motion.button>
              </div>

              {/* Module Progress Overview */}
              {!sidebarCollapsed && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Module Progress</span>
                    <span className="font-medium text-indigo-600">
                      {subtopics.length > 0
                        ? Math.round(
                            subtopics.reduce((acc, s) => acc + (Number(s.readTime / s.totalTime) * 100 || 0), 0) / subtopics.length
                          )
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                      style={{
                        width: `${subtopics.length > 0 ? subtopics.reduce((acc, s) => acc + (Number(s.readTime / s.totalTime) * 100 || 0), 0) / subtopics.length : 0}%`
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Subtopics List */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-2">
                {subtopicsLoading ? (
                  <div className="p-4 text-center text-gray-500">Loading subtopics...</div>
                ) : subtopics.length === 0 ? (
                  <div className="p-4 text-center text-gray-500">No subtopics found.</div>
                ) : (
                  subtopics.map((subtopic, index) => (
                    <motion.div
                      key={subtopic.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => {
                        // Check if this card should be disabled
                        // Only lock if syllabusSequence is true AND previous card is not completed
                        const isDisabled =
                          state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime;

                        if (!isDisabled) {
                          setActiveSubtopic(subtopic.id);
                        }
                      }}
                      className={`cursor-pointer rounded-lg transition-all ${
                        activeSubtopic === subtopic.id
                          ? "border-l-4 border-brand-primary bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20"
                          : "hover:bg-gray-200"
                      } ${sidebarCollapsed ? "p-2" : "p-4"} ${
                        // Disable next card if syllabusSequence is true AND previous card is not completed
                        state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime
                          ? "cursor-not-allowed bg-gray-100 opacity-50"
                          : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`flex-1 ${sidebarCollapsed ? "hidden" : ""}`}>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{subtopic.subTopic?.name || "Untitled"}</h3>
                            {subtopic.locked && <Lock className="h-4 w-4 text-gray-600" />}
                            {/* Show lock icon if this card is disabled */}
                            {state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime && (
                              <Lock className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                          <p className="mt-1 line-clamp-2 text-sm text-gray-600">{subtopic.subTopic?.description || ""}</p>
                          {/* Show disabled message if card is locked */}
                          {state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime && (
                            <p className="mt-1 text-xs text-red-600">🔒 Complete previous module to unlock</p>
                          )}
                          <div className="mt-2 flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Layers className="h-3 w-3" />
                              <span>
                                {subtopic.totalReadMaterial || 0}/{subtopic.totalContentMaterial || 0}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-600">
                              <Clock className="h-3 w-3" />
                              <span>{`${subtopic.duration} min` || "0 min"}</span>
                            </div>
                            {/* <div className="flex items-center gap-1 text-xs text-yellow-600">
                              <Zap className="h-3 w-3" />
                              <span>
                                {subtopic.earnedXP || 0}/{subtopic.totalXP || 0}
                              </span>
                            </div> */}
                          </div>
                        </div>

                        {sidebarCollapsed ? (
                          <div className="relative">
                            <div
                              className={`flex h-10 w-7 items-center justify-center rounded-lg ${
                                activeSubtopic === subtopic.id ? "bg-indigo-600 text-white" : "bg-gray-200 text-gray-600"
                              }`}
                            >
                              <span className="text-sm font-bold">{index + 1}</span>
                            </div>
                            {subtopic.progress > 0 && (
                              <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-500">
                                <CheckCircle className="h-3 w-3 text-white" />
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex flex-col items-end gap-2">
                            <ChevronRight
                              className={`h-5 w-5 text-gray-600 transition-transform ${activeSubtopic === subtopic.id ? "rotate-90" : ""}`}
                            />
                            {subtopic.progress === 100 && <BadgeCheck className="h-5 w-5 text-green-500" />}
                          </div>
                        )}
                      </div>

                      {/* Progress Bar */}
                      {!sidebarCollapsed && (
                        <div className="mt-3">
                          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${(subtopic.readTime / subtopic?.totalTime) * 100 || 0}%` }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                              className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                            />
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && !sidebarCollapsed && (
              <div className="border-t border-gray-200 p-4">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                    className="rounded-lg bg-gray-100 px-3 py-1 text-sm transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`rounded-lg px-3 py-1 text-sm transition-colors ${page === p ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={page === totalPages}
                    className="rounded-lg bg-gray-100 px-3 py-1 text-sm transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Mobile Sidebar Overlay */}
          <AnimatePresence>
            {showMobileSidebar && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowMobileSidebar(false)}
                  className="fixed inset-0 z-40 bg-black/30 lg:hidden"
                />
                <motion.div
                  initial={{ x: -320 }}
                  animate={{ x: 0 }}
                  exit={{ x: -320 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="fixed bottom-0 left-0 top-0 z-50 w-80 overflow-y-auto bg-white shadow-xl lg:hidden"
                >
                  {/* Mobile Sidebar Header */}
                  <div className="flex items-center justify-between border-b border-gray-200 p-4">
                    <h2 className="text-lg font-bold text-gray-900">Course Modules</h2>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowMobileSidebar(false)}
                      className="rounded-lg p-2 hover:bg-gray-200"
                    >
                      <X className="h-5 w-5 text-gray-600" />
                    </motion.button>
                  </div>

                  {/* Mobile Subtopics List */}
                  <div className="p-4">
                    <div className="space-y-2">
                      {subtopics.map((subtopic, index) => (
                        <motion.div
                          key={subtopic.id}
                          onClick={() => {
                            // Check if this card should be disabled
                            const isDisabled =
                              state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime;

                            if (!isDisabled) {
                              setActiveSubtopic(subtopic.id);
                              setShowMobileSidebar(false);
                            }
                          }}
                          className={`cursor-pointer rounded-lg p-4 transition-all ${
                            activeSubtopic === subtopic.id
                              ? "border-l-4 border-indigo-600 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"
                              : "hover:bg-gray-200"
                          } ${
                            // Disable next card if syllabusSequence is true AND previous card is not completed
                            state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime
                              ? "cursor-not-allowed bg-gray-100 opacity-50"
                              : ""
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-gray-900">{subtopic.subTopic?.name || "Untitled"}</h3>
                            {/* Show lock icon if this card is disabled */}
                            {state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime && (
                              <Lock className="h-4 w-4 text-red-500" />
                            )}
                          </div>
                          <p className="mt-1 text-sm text-gray-600">{subtopic.subTopic?.description || ""}</p>
                          {/* Show disabled message if card is locked */}
                          {state?.syllabusSequence && index > 0 && subtopics[index - 1]?.readTime < subtopics[index - 1]?.totalTime && (
                            <p className="mt-1 text-xs text-red-600">🔒 Complete previous module to unlock</p>
                          )}
                          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-200">
                            <div
                              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600"
                              style={{ width: `${subtopic.progress || 0}%` }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Enhanced Center Content Area */}
          <div className="min-w-0 flex-1 overflow-y-auto bg-white">
            <div className="p-4 sm:p-6">
              {/* Enhanced Content Header */}
              <div className="mb-6">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {(activeSubtopic && subtopics.find((s) => s.id === activeSubtopic)?.subTopic?.name) || "Learning Materials"}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      {activeSubtopic && subtopics.find((s) => s.id === activeSubtopic)?.subTopic?.description}
                    </p>
                  </div>

                  {/* View Controls */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center rounded-lg bg-white p-1">
                      <button
                        onClick={() => setViewMode("grid")}
                        className={`rounded p-2 transition-all ${viewMode === "grid" ? "bg-gray-200 shadow-sm" : "hover:bg-gray-200"}`}
                      >
                        <Grid className="h-4 w-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => setViewMode("list")}
                        className={`rounded p-2 transition-all ${viewMode === "list" ? "bg-gray-200 shadow-sm" : "hover:bg-gray-200"}`}
                      >
                        <List className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Search and Filters Bar */}
                <div className="flex items-center gap-4">
                  {/* Enhanced Search */}
                  {/* <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-600" />
                    <input
                      type="text"
                      placeholder="Search by title, description, or tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm transition-all focus:border-transparent focus:ring-2 focus:ring-indigo-600"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 transform text-gray-600 hover:text-gray-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div> */}

                  {/* Filter Button */}
                  {/* <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowFilters(!showFilters)}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                      showFilters ? "bg-indigo-600 text-white" : "border border-gray-200 bg-white hover:bg-gray-100"
                    }`}
                  >
                    <Filter className="h-4 w-4" />
                    <span>Filters</span>
                    {(contentFilter !== "all" || difficultyFilter !== "all") && (
                      <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-xs">2</span>
                    )}
                  </motion.button> */}

                  {/* Sort Dropdown */}
                  {/* <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm focus:border-transparent focus:ring-2 focus:ring-indigo-600"
                  >
                    <option value="default">Default Order</option>
                    <option value="duration">Duration</option>
                    <option value="difficulty">Difficulty</option>
                    <option value="xp">XP Reward</option>
                  </select> */}
                </div>

                {/* Filters Panel */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4 rounded-lg border border-gray-200 bg-white p-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        {/* Content Type Filter */}
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-600">Content Type</label>
                          <select
                            value={contentFilter}
                            onChange={(e) => setContentFilter(e.target.value)}
                            className="w-full rounded-lg border border-gray-600 bg-gray-200 px-3 py-2 text-sm"
                          >
                            <option value="all">All Types</option>
                            <option value="video">Videos</option>
                            <option value="document">Documents</option>
                            <option value="audio">Audio</option>
                            <option value="quiz">Quizzes</option>
                            <option value="assignment">Assignments</option>
                            <option value="interactive">Interactive</option>
                          </select>
                        </div>

                        {/* Difficulty Filter */}
                        <div>
                          <label className="mb-2 block text-sm font-medium text-gray-600">Difficulty</label>
                          <select
                            value={difficultyFilter}
                            onChange={(e) => setDifficultyFilter(e.target.value)}
                            className="w-full rounded-lg border border-gray-600 bg-gray-200 px-3 py-2 text-sm"
                          >
                            <option value="all">All Levels</option>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                          </select>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Enhanced Content Grid/List */}
              {activeSubtopic && (
                <div className={viewMode === "grid" ? "grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
                  {contentLoading ? (
                    <div className="py-8 text-center text-gray-600">Loading content...</div>
                  ) : Array.isArray(subtopicContent) && subtopicContent.length > 0 ? (
                    getFilteredContent(subtopicContent).map((content: any, index) => {
                      const contentType = getContentTypeFromMime(content.fileMimeType);
                      const IconComponent = getContentIcon(content);
                      const isVideo = contentType === "video" || (content.filePath && isVideoFile(content.filePath, content.fileMimeType));

                      return (
                        <motion.div
                          key={content.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ scale: viewMode === "grid" ? 1.02 : 1.01 }}
                          onClick={() => handleContentClick(content)}
                          className="group cursor-pointer overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
                        >
                          {/* Progress Indicator */}
                          {content.completionPercentage !== undefined && content.completionPercentage > 0 && (
                            <div className="h-1 bg-gray-200">
                              <div
                                className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-all"
                                style={{ width: `${content.completionPercentage}%` }}
                              />
                            </div>
                          )}

                          <div className="p-6">
                            <div className={`flex ${viewMode === "list" ? "items-center" : "flex-col"} gap-4`}>
                              {/* Content Header */}
                              <div className="flex flex-1 items-start gap-4">
                                {/* Icon with Status */}
                                <div className="relative">
                                  <div
                                    className={`rounded-lg p-3 transition-colors ${
                                      content.completed
                                        ? "bg-green-900/20"
                                        : content.completionPercentage && content.completionPercentage > 0
                                          ? "bg-yellow-900/20"
                                          : "bg-brand-primary/20"
                                    }`}
                                  >
                                    {content.completed ? (
                                      <CheckCircle className="h-6 w-6 text-green-600" />
                                    ) : content.completionPercentage && content.completionPercentage > 0 ? (
                                      <div className="relative">
                                        <IconComponent className="h-6 w-6 text-yellow-600" />
                                        <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500 text-xs font-bold text-gray-900">
                                          {Math.round(content.completionPercentage)}%
                                        </div>
                                      </div>
                                    ) : (
                                      <IconComponent className="h-6 w-6 text-brand-primary" />
                                    )}
                                  </div>

                                  {/* Offline Indicator */}
                                  {content.offlineAvailable && (
                                    <div className="absolute -right-1 -top-1 rounded-full bg-green-500 p-1">
                                      <CloudOff className="h-3 w-3 text-white" />
                                    </div>
                                  )}
                                </div>

                                <div className="flex-1">
                                  <div className="flex items-start justify-between">
                                    <div>
                                      <h3 className="font-semibold text-gray-900 transition-colors group-hover:text-brand-primary">
                                        {content.title || content.fileName || "Untitled"}
                                      </h3>

                                      {content.description && (
                                        <p className="mt-1 line-clamp-2 text-sm text-gray-600">{content.description}</p>
                                      )}

                                      {/* Instructor Info */}
                                      {content.instructor && (
                                        <div className="mt-2 flex items-center gap-2">
                                          <img
                                            src={content.instructor.avatar}
                                            alt={content.instructor.name}
                                            className="h-6 w-6 rounded-full"
                                          />
                                          <span className="text-xs text-gray-600">{content.instructor.name}</span>
                                          {content.instructor.rating && (
                                            <div className="flex items-center gap-1">
                                              <Star className="h-3 w-3 fill-current text-yellow-500" />
                                              <span className="text-xs text-gray-600">{content.instructor.rating}</span>
                                            </div>
                                          )}
                                        </div>
                                      )}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="ml-4 flex items-center gap-2">
                                      {false && (
                                        <motion.button
                                          whileHover={{ scale: 1.1 }}
                                          whileTap={{ scale: 0.9 }}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            const isBookmarked = bookmarks.includes(content.id);
                                            setBookmarks((prev) =>
                                              isBookmarked ? prev.filter((id) => id !== content.id) : [...prev, content.id]
                                            );
                                          }}
                                          className="rounded-lg p-2 transition-all hover:bg-gray-100"
                                        >
                                          {bookmarks.includes(content.id) ? (
                                            <Bookmark className="h-4 w-4 fill-current text-brand-primary" />
                                          ) : (
                                            <Bookmark className="h-4 w-4 text-gray-600" />
                                          )}
                                        </motion.button>
                                      )}

                                      {(content.downloadable || content.filePath) && (
                                        <motion.button
                                          whileHover={{ scale: 1.1 }}
                                          whileTap={{ scale: 0.9 }}
                                          onClick={(e) => handleDownload(content, e)}
                                          className="rounded-lg p-2 transition-all hover:bg-gray-100"
                                        >
                                          <Download className="h-4 w-4 text-gray-600" />
                                        </motion.button>
                                      )}
                                    </div>
                                  </div>

                                  {/* Content Stats */}
                                  <div className="mt-3 flex flex-wrap items-center gap-3">
                                    <div className="flex items-center gap-1 text-xs text-gray-600">
                                      <Clock className="h-3 w-3" />
                                      {content.duration ? `${formatDuration(content.duration)} ` : content.duration || "N/A"}
                                    </div>

                                    {content.xpReward && (
                                      <div className="flex items-center gap-1 text-xs font-medium text-yellow-600">
                                        <Zap className="h-3 w-3" />
                                        {content.xpReward} XP
                                      </div>
                                    )}

                                    {content.difficulty && (
                                      <span
                                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${getDifficultyColor(content.difficulty)}`}
                                      >
                                        {content.difficulty}
                                      </span>
                                    )}

                                    {content.views !== undefined && (
                                      <div className="flex items-center gap-1 text-xs text-gray-600">
                                        <Eye className="h-3 w-3" />
                                        {content.views.toLocaleString()} views
                                      </div>
                                    )}

                                    {content.rating !== undefined && (
                                      <div className="flex items-center gap-1 text-xs text-gray-600">
                                        <Star className="h-3 w-3 fill-current text-yellow-500" />
                                        {content.rating}
                                      </div>
                                    )}

                                    {content.discussions !== undefined && content.discussions > 0 && (
                                      <div className="flex items-center gap-1 text-xs text-gray-600">
                                        <MessageSquare className="h-3 w-3" />
                                        {content.discussions}
                                      </div>
                                    )}

                                    {content.fileSizeMb && (
                                      <div className="flex items-center gap-1 text-xs text-gray-600">
                                        <span>{parseFloat(content.fileSizeMb).toFixed(1)} MB</span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Tags */}
                                  {content.tags && content.tags.length > 0 && (
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                      {content.tags.slice(0, 3).map((tag: string) => (
                                        <span key={tag} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                                          #{tag}
                                        </span>
                                      ))}
                                      {content.tags.length > 3 && <span className="text-xs text-gray-600">+{content.tags.length - 3}</span>}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Quick Actions (for list view) */}
                              {viewMode === "list" && content.type === "video" && (
                                <div className="flex items-center gap-2">
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-white transition-all hover:bg-brand-primary/90"
                                  >
                                    <Play className="h-4 w-4" />
                                    <span className="text-sm font-medium">Start</span>
                                  </motion.button>
                                </div>
                              )}
                            </div>

                            {/* Resources Section (if available) */}
                            {content.resources && content.resources.length > 0 && (
                              <div className="mt-4 border-t border-gray-200 pt-4">
                                <div className="flex items-center gap-2 text-xs text-gray-600">
                                  <Paperclip className="h-3 w-3" />
                                  <span>{content.resources.length} resources</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })
                  ) : (
                    <div className="py-8 text-center text-gray-600">Select a subtopic to view its content</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
