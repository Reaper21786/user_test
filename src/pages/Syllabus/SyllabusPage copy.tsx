import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Battery,
  Book,
  BrainCircuit,
  CheckCircle,
  Clock,
  Eye,
  Flame,
  Grid,
  Hexagon,
  Lightbulb,
  Network,
  Orbit,
  Rocket,
  Search,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trophy,
  X,
  XCircle,
  Zap
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TopicDetailModal } from "../../components/TopicDetailModal";
import { EmptyState } from "../../components/ui/EmptyState";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { Subject, Topic, useGetSubjectsQuery } from "../../redux/apiService/syllabusService";

const itemsPerPage = 10;
const topicSubjectLimit = 9;
const MASTERY_LEVEL_BARS = 6; // Change this to adjust number of mastery level bars

interface StudyStats {
  streak: number;
  totalHours: number;
  topicsCompleted: number;
  averageScore: number;
  nextMilestone: string;
  rank: string;
  xp: number;
  level: number;
}

interface AIInsight {
  id: string;
  type: "strength" | "weakness" | "recommendation" | "prediction";
  message: string;
  icon: any;
  color: string;
}

export function SyllabusPage() {
  const navigate = useNavigate();
  const [selectedTopic, setSelectedTopic] = useState<(Topic & { duration: number }) | null>(null);
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "neural" | "galaxy">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [hoveredTopic, setHoveredTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState<string>("all");
  const [filterProgress, setFilterProgress] = useState<string>("all");
  const [showAIInsights, setShowAIInsights] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { data: subjectsResponse, isLoading, error } = useGetSubjectsQuery({ page: currentPage, limit: itemsPerPage });
  console.log("🚀 ~ SyllabusPage ~ subjectsResponse:", subjectsResponse);

  const [studyStats] = useState<StudyStats>({
    streak: 0,
    totalHours: 0,
    topicsCompleted: 0,
    averageScore: 0,
    nextMilestone: "Comming Soon",
    rank: "Comming Soon",
    xp: 0,
    level: 0
  });

  const [aiInsights] = useState<AIInsight[]>([
    {
      id: "1",
      type: "strength",
      message: "Excellent progress in Ancient History! Your retention rate is 92%",
      icon: Trophy,
      color: "emerald"
    },
    {
      id: "2",
      type: "recommendation",
      message: "Focus on Monetary Policy next - it aligns with your learning pattern",
      icon: Lightbulb,
      color: "amber"
    },
    {
      id: "3",
      type: "prediction",
      message: "At current pace, you'll complete Economics in 3 weeks",
      icon: Rocket,
      color: "indigo"
    }
  ]);

  // Particle animation effect
  useEffect(() => {
    if (viewMode !== "galaxy" || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: `hsla(${Math.random() * 60 + 200}, 70%, 60%, 0.6)`
      });
    }

    const animate = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
      });

      requestAnimationFrame(animate);
    };

    animate();
  }, [viewMode]);

  const handleStartLearning = (subjectId: string, topicId: string, topicTitle: string) => {
    navigate(`/module/${subjectId}/topic/${topicId}`, { state: { topicTitle } });
  };

  const getProgressGradient = (progress: number) => {
    if (progress < 30) return "linear-gradient(135deg, #fee2e2, #fecaca)";
    if (progress < 70) return "linear-gradient(135deg, #fef3c7, #fde68a)";
    return "linear-gradient(135deg, #d1fae5, #a7f3d0)";
  };

  const calculateProgress = (spentDuration: number = 0, requiredDuration: number = 0) => {
    if (requiredDuration === 0) return 0;
    return Math.min(Math.round((spentDuration / requiredDuration) * 100), 100);
  };

  const getMasteryLevel = (progress: number) => {
    // Convert progress percentage to mastery level (0 to MASTERY_LEVEL_BARS)
    if (progress === 0) return 0;
    const progressPerBar = 100 / MASTERY_LEVEL_BARS;
    return Math.min(Math.ceil(progress / progressPerBar), MASTERY_LEVEL_BARS);
  };

  const getProgressColor = (progress: number) => {
    if (progress < 30) return "#ef4444";
    if (progress < 70) return "#f59e0b";
    return "#10b981";
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return (
          <div className="flex items-center gap-1 text-green-600">
            <Battery className="h-3 w-3" /> Easy
          </div>
        );
      case "medium":
        return (
          <div className="flex items-center gap-1 text-yellow-600">
            <Target className="h-3 w-3" /> Medium
          </div>
        );
      case "hard":
        return (
          <div className="flex items-center gap-1 text-red-600">
            <Flame className="h-3 w-3" /> Hard
          </div>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Syllabus</h2>
            <p className="mt-1 text-sm text-gray-600">Explore the syllabus and start learning</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-8">
          <div className="gap-8 space-y-6 rounded-xl bg-white p-4 shadow-md">
            <EmptyState type="loading" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    let errorMessage = "Failed to fetch subjects. Please try again later.";
    if (typeof error === "object" && error !== null) {
      if ("data" in error && error.data && typeof error.data === "object" && "message" in error.data) {
        errorMessage = String(error.data.message);
      } else if ("message" in error && typeof error.message !== "undefined") {
        errorMessage = String(error.message);
      }
    }
    return (
      <DashboardLayout>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Syllabus</h2>
            <p className="mt-1 text-sm text-gray-600">Explore the syllabus and start learning</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-8">
          <div className="gap-8 space-y-6 rounded-xl bg-white p-4 shadow-md">
            <EmptyState type="error" errorMessage={errorMessage} />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const totalPages = subjectsResponse ? Math.ceil(subjectsResponse?.data?.count / itemsPerPage) : 1;

  return (
    <DashboardLayout>
      <div className="relative">
        {/* Subtle Futuristic Background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30" />
          {viewMode === "galaxy" && <canvas ref={canvasRef} className="absolute inset-0 opacity-30" />}
        </div>

        {/* Enhanced Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative mb-8">
          <div className="rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1">
            <div className="rounded-xl bg-white p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h1 className="mb-2 flex items-center gap-3 text-3xl font-bold text-gray-900">
                    <Hexagon className="h-8 w-8 text-blue-600" />
                    Neural Syllabus Matrix
                  </h1>
                  <p className="text-gray-600">AI-Enhanced Learning Pathways</p>
                </div>

                {/* Study Stats Bar */}
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-orange-100 p-2">
                      <Flame className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Streak</p>
                      {/* <p className="text-lg font-bold text-gray-900">{studyStats.streak} days</p> */}
                      <p className="text-sm font-bold text-gray-900">Comming Soon</p>
                    </div>
                  </div>
                  <div className="h-12 w-px bg-gray-200" />
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-yellow-100 p-2">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Rank</p>
                      {/* <p className="text-lg font-bold text-gray-900">{studyStats.rank}</p> */}
                      <p className="text-sm font-bold text-gray-900">Comming Soon</p>
                    </div>
                  </div>
                  <div className="h-12 w-px bg-gray-200" />
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-purple-100 p-2">
                      <Zap className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Level {studyStats.level}</p>
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                          style={{ width: `${(studyStats.xp % 500) / 5}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Control Panel */}

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
            <div className="flex flex-col gap-4 lg:flex-row">
              {/* Search Bar */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search topics..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-gray-900 placeholder-gray-400 transition-all focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20"
                  />
                  {searchQuery && (
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3 top-1/2 -translate-y-1/2">
                      <button onClick={() => setSearchQuery("")} className="rounded-lg p-1 transition-colors hover:bg-white/10">
                        <XCircle className="h-4 w-4 text-gray-400" />
                      </button>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* View Mode Selector */}
              <div className="flex items-center gap-2 rounded-xl bg-gray-50 p-1">
                {[
                  { id: "grid", icon: Grid, label: "Grid Matrix" },
                  { id: "neural", icon: Network, label: "Neural Map", disabled: true },
                  { id: "galaxy", icon: Orbit, label: "Galaxy View", disabled: true }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => (mode.disabled ? null : setViewMode(mode.id as any))}
                    disabled={mode.disabled}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2 transition-all ${
                      viewMode === mode.id ? "bg-blue-600 text-white shadow-md" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    } ${mode.disabled ? "cursor-not-allowed opacity-50" : ""}`}
                  >
                    <mode.icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{mode.label}</span>
                  </button>
                ))}
              </div>

              {/* Filters */}
              {false && (
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-3 transition-all ${
                    showFilters
                      ? "border-purple-300 bg-purple-50 text-purple-700"
                      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                  {(filterDifficulty !== "all" || filterProgress !== "all") && (
                    <span className="rounded-full bg-purple-600 px-2 py-0.5 text-xs text-white">
                      {[filterDifficulty !== "all", filterProgress !== "all"].filter(Boolean).length}
                    </span>
                  )}
                </button>
              )}
            </div>

            {/* Filter Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-4 overflow-hidden border-t border-gray-200 pt-4"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-600">Difficulty</label>
                      <select
                        value={filterDifficulty}
                        onChange={(e) => setFilterDifficulty(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      >
                        <option value="all">All Levels</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-600">Progress</label>
                      <select
                        value={filterProgress}
                        onChange={(e) => setFilterProgress(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      >
                        <option value="all">All Progress</option>
                        <option value="not-started">Not Started</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-600">Subject</label>
                      <select
                        value="all"
                        onChange={(e) => {}}
                        className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      >
                        <option value="all">All Subjects</option>
                        {subjectsResponse?.data?.rows.map((subject: Subject) => (
                          <option key={subject.subjectId} value={subject.subjectId}>
                            {subject.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* AI Insights Panel */}
        {showAIInsights && false && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="mb-8">
            <div className="rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <BrainCircuit className="h-5 w-5 text-purple-600" />
                  AI Learning Insights
                </h3>
                <button onClick={() => setShowAIInsights(false)} className="rounded-lg p-1 transition-colors hover:bg-purple-100">
                  <X className="h-4 w-4 text-gray-500" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {aiInsights.map((insight, index) => (
                  <motion.div
                    key={insight.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`rounded-lg p-2 ${
                          insight.color === "emerald" ? "bg-emerald-100" : insight.color === "amber" ? "bg-amber-100" : "bg-indigo-100"
                        }`}
                      >
                        <insight.icon
                          className={`h-5 w-5 ${
                            insight.color === "emerald"
                              ? "text-emerald-600"
                              : insight.color === "amber"
                                ? "text-amber-600"
                                : "text-indigo-600"
                          }`}
                        />
                      </div>
                      <p className="text-sm text-gray-700">{insight.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Content */}
        <div className="space-y-8">
          {/* Grid View */}
          {viewMode === "grid" && (
            <div className="space-y-8">
              {!subjectsResponse?.data?.rows || subjectsResponse?.data?.rows.length === 0 ? (
                <EmptyState
                  type="empty"
                  title="No Subjects Found"
                  description="There are no subjects available. Please check back later."
                />
              ) : (
                subjectsResponse?.data?.rows.map((subject: Subject, subjectIndex: number) => (
                  <motion.div
                    key={subject.subjectId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: subjectIndex * 0.1 }}
                    className="space-y-6"
                  >
                    {/* Subject Header */}
                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-blue-100 to-purple-100 p-3">
                            <Book className="h-8 w-8 text-blue-600" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-gray-900">{subject.name}</h2>
                            <div className="mt-2 flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                <div className="h-2 w-48 overflow-hidden rounded-full bg-gray-200">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{
                                      width: `${
                                        subject.subjectTimeRequired > 0
                                          ? Math.round((subject.subjectTimeSpent / subject.subjectTimeRequired) * 100)
                                          : 0
                                      }%`
                                    }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className="relative h-full rounded-full"
                                    style={{
                                      background: "linear-gradient(90deg, #3b82f6, #60a5fa)"
                                    }}
                                  />
                                </div>
                                <span className="text-sm font-medium text-gray-600">
                                  {subject.subjectTimeRequired > 0
                                    ? Math.round((subject.subjectTimeSpent / subject.subjectTimeRequired) * 100)
                                    : 0}
                                  %
                                </span>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                {subject.topics?.filter((t) => calculateProgress(t.spentDuration, t.requiredDuration) === 100).length || 0}/
                                {subject.topics?.length || 0} completed
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* <div className="flex items-center gap-3">
                          <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-700 transition-all hover:bg-gray-100">
                            <BarChart2 className="h-4 w-4" />
                            Analytics
                          </button>
                          <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white shadow-md transition-all hover:bg-blue-700">
                            <Play className="h-4 w-4" />
                            Continue
                          </button>
                        </div> */}
                      </div>
                    </div>

                    {/* Topic Grid */}
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                      {subject?.topics?.slice(0, topicSubjectLimit).map((topic: Topic, index: number) => (
                        <motion.div
                          key={topic.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="perspective-1000 relative h-56 cursor-pointer"
                          onMouseEnter={() => setHoveredTopic(topic.id)}
                          onMouseLeave={() => setHoveredTopic(null)}
                        >
                          {/* 3D Flip Card Container */}
                          <div
                            className={`transform-style-3d absolute inset-0 transition-transform duration-700 ${
                              hoveredTopic === topic.id ? "rotate-y-180" : ""
                            }`}
                          >
                            {/* Front of Card */}
                            <div
                              className="backface-hidden absolute inset-0 overflow-hidden rounded-xl shadow-lg"
                              style={{
                                background: getProgressGradient(calculateProgress(topic.spentDuration, topic.requiredDuration)),
                                border: "1px solid",
                                borderColor: getProgressColor(calculateProgress(topic.spentDuration, topic.requiredDuration))
                              }}
                            >
                              {/* Progress Fill Animation */}
                              {calculateProgress(topic.spentDuration, topic.requiredDuration) > 0 && (
                                <motion.div
                                  className="absolute bottom-0 left-0 right-0 opacity-20"
                                  initial={{ height: 0 }}
                                  animate={{ height: `${calculateProgress(topic.spentDuration, topic.requiredDuration)}%` }}
                                  style={{
                                    background: getProgressColor(calculateProgress(topic.spentDuration, topic.requiredDuration))
                                  }}
                                />
                              )}

                              {/* Content */}
                              <div className="relative flex h-full flex-col justify-between p-4">
                                {/* Header */}
                                <div>
                                  <div className="mb-2 flex items-start justify-between">
                                    <div className="flex-1">
                                      <h3 className="mb-1 line-clamp-2 font-semibold text-gray-900">{topic.title}</h3>
                                      {topic.aiRecommended && (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                                          <Sparkles className="h-3 w-3" />
                                          AI Pick
                                        </span>
                                      )}
                                    </div>
                                    {topic.badges && topic.badges.length > 0 && <Award className="h-4 w-4 text-yellow-400" />}
                                  </div>

                                  {/* Stats */}
                                  <div className="flex items-center gap-3 text-xs text-gray-600">
                                    <div className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {subject.duration} min
                                    </div>
                                    {getDifficultyIcon("medium")}
                                  </div>
                                </div>

                                {/* Progress Section */}
                                <div className="space-y-3">
                                  {/* Progress Ring */}
                                  <div className="flex items-center justify-between">
                                    <div className="relative h-16 w-16">
                                      <svg className="absolute inset-0">
                                        <circle cx="32" cy="32" r="28" stroke="rgba(0,0,0,0.1)" strokeWidth="4" fill="none" />
                                        <circle
                                          cx="32"
                                          cy="32"
                                          r="28"
                                          stroke={getProgressColor(calculateProgress(topic.spentDuration, topic.requiredDuration))}
                                          strokeWidth="4"
                                          fill="none"
                                          strokeDasharray={`${2 * Math.PI * 28}`}
                                          strokeDashoffset={`${2 * Math.PI * 28 * (1 - calculateProgress(topic.spentDuration, topic.requiredDuration) / 100)}`}
                                          className="transition-all duration-1000"
                                        />
                                      </svg>
                                      <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-sm font-bold text-gray-900">
                                          {calculateProgress(topic.spentDuration, topic.requiredDuration)}%
                                        </span>
                                      </div>
                                    </div>

                                    {/* Mastery Level */}
                                    <div className="flex items-center gap-1">
                                      {[...Array(MASTERY_LEVEL_BARS)].map((_, i) => {
                                        const currentProgress = calculateProgress(topic.spentDuration, topic.requiredDuration);
                                        const masteryLevel = getMasteryLevel(currentProgress);
                                        return (
                                          <div
                                            key={i}
                                            className={`h-6 w-1.5 rounded-full transition-all ${
                                              i < masteryLevel ? "bg-gradient-to-t from-blue-500 to-purple-500" : "bg-gray-300"
                                            }`}
                                          />
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Back of Card */}
                            <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                              <div className="flex h-full flex-col justify-between overflow-y-auto p-4 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-gray-300/30 [&::-webkit-scrollbar-thumb]:hover:bg-gray-400/40 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1">
                                <div>
                                  <h3 className="mb-2 font-semibold text-gray-900">{topic.title}</h3>
                                  <p className="mb-3 line-clamp-3 text-sm text-gray-600">{topic.description}</p>

                                  {/* Quick Stats */}
                                  <div className="space-y-2 text-xs text-gray-500">
                                    <div className="flex items-center justify-between">
                                      <span>Subtopics:</span>
                                      <span className="font-medium text-gray-700">4</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                      <span>Time Required:</span>
                                      <span className="font-medium text-gray-700">{subject.duration} min</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-2">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleStartLearning(subject.subjectId, topic.id, topic.title);
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-2 text-sm font-medium text-white transition-all hover:from-blue-700 hover:to-purple-700"
                                  >
                                    <Rocket className="h-4 w-4" />
                                    {calculateProgress(topic.spentDuration, topic.requiredDuration) === 0
                                      ? "Start Learning"
                                      : calculateProgress(topic.spentDuration, topic.requiredDuration) === 100
                                        ? "Review"
                                        : "Continue"}
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedTopic({ ...topic, duration: subject.duration });
                                      setShowTopicModal(true);
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-200"
                                  >
                                    <Eye className="h-4 w-4" />
                                    View Details
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}

                      {subject.topics?.length > topicSubjectLimit && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: topicSubjectLimit * 0.05 }}
                          className="perspective-1000 group relative h-56 cursor-pointer"
                          onClick={() => navigate(`/topics/${subject?.subjectId}`)}
                        >
                          <div className="absolute inset-0 flex items-center justify-center rounded-xl border-2 border-dashed bg-indigo-50/50 transition-all hover:bg-indigo-100/50">
                            <div className="text-center">
                              <div className="mb-3 flex justify-center">
                                <ArrowRight className="h-8 w-8 text-indigo-400" />
                              </div>
                              <h3 className="mb-1 font-medium text-indigo-600">View More</h3>
                              <p className="text-sm text-indigo-400">Explore additional topics</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          )}

          {/* Neural View */}
          {viewMode === "neural" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative h-[600px] overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-purple-50"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="mb-4 rounded-2xl bg-white p-4 shadow-lg">
                    <Network className="mx-auto h-16 w-16 text-blue-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">Neural Learning Map</h3>
                  <p className="text-gray-600">Interactive knowledge graph coming soon</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Galaxy View */}
          {viewMode === "galaxy" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative h-[600px] overflow-hidden rounded-2xl border border-gray-200 bg-gradient-to-br from-purple-50 to-pink-50"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="z-10 text-center">
                  <div className="mb-4 rounded-2xl bg-white p-4 shadow-lg">
                    <Orbit className="mx-auto h-16 w-16 animate-spin-slow text-purple-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">Galaxy Learning View</h3>
                  <p className="text-gray-600">Explore your knowledge universe</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-lg px-4 py-2 ${
                    currentPage === page ? "bg-indigo-600 text-white" : "bg-gray-100 hover:bg-gray-200"
                  } transition-colors`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}

        {/* Topic Detail Modal */}
        {showTopicModal && selectedTopic && (
          <TopicDetailModal
            topic={selectedTopic}
            subjectName={
              subjectsResponse?.data.rows.find((subject: Subject) => subject.topics.some((t: Topic) => t.id === selectedTopic.id))?.name ||
              ""
            }
            onClose={() => setShowTopicModal(false)}
            onStartLearning={(topicId) => {
              setShowTopicModal(false);
              handleStartLearning(
                subjectsResponse?.data.rows.find((subject: Subject) => subject.topics.some((t: Topic) => t.id === topicId))?.subjectId ||
                  "",
                topicId,
                selectedTopic?.title || ""
              );
            }}
          />
        )}
      </div>
    </DashboardLayout>
  );
}
