import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/pagination";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  FileText,
  RefreshCw,
  Trophy,
  TrendingUp,
  ChevronRight,
  Award,
  Target,
  BarChart2,
  Timer,
  Users,
  Star,
  Zap,
  Shield,
  Brain,
  PenTool,
  FileCheck,
  History,
  Filter,
  Search,
  AlertCircle,
  CheckCircle,
  XCircle,
  Lock,
  Unlock,
  Sparkles,
  Bot,
  Gamepad2,
  Moon,
  Sun,
  Mic,
  PlayCircle,
  PauseCircle,
  Volume2,
  Bell,
  ArrowUpRight,
  Flame,
  Medal,
  Crown,
  Rocket,
  Eye,
  Grid as GridIcon,
  List
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { useExamLiveQuestionGenerationApiQuery } from "../redux/apiService/examApisService";
import { useGetStudentAnalyticsQuery } from "../redux/apiService/analyticsApisService";
import Input from "@/components/ui/Input";
import useDebounce from "@/utils/hooks/useDebounce";
import { motion, AnimatePresence } from "framer-motion";

const limit = 10;

interface ExamStats {
  totalExams: number;
  attemptedExams: number;
  averageScore: number;
  streak: number;
  rank: number;
  improvement: number;
  weeklyGoal: number;
  weeklyProgress: number;
  // studyTime: number;
  accuracy: number;
  best_percentage: number;
}

export function LiveExam() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const [countdown, setCountdown] = useState<{ [key: string]: string }>({});
  const [isExpanded, setIsExpanded] = useState<{ [key: string]: boolean }>({});
  const [filterStatus, setFilterStatus] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [darkMode, setDarkMode] = useState(false);
  const [showAIRecommendations, setShowAIRecommendations] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [selectedView, setSelectedView] = useState<"grid" | "list">("list");
  const debouncedSearch = useDebounce(search, 1000);

  const {
    data: questionData,
    isLoading,
    error,
    refetch
  } = useExamLiveQuestionGenerationApiQuery({
    limit,
    page,
    search: debouncedSearch,
    status: filterStatus
  });

  // Fetch analytics data
  const { data: analyticsData, isLoading: isAnalyticsLoading } = useGetStudentAnalyticsQuery({});

  // Stats based on real analytics data
  const stats: ExamStats = {
    totalExams: questionData?.count || analyticsData?.total_exams || 0,
    attemptedExams:
      questionData?.rows?.filter((exam: any) => exam.process_status === "COMPLETED").length || analyticsData?.total_exams || 0,
    averageScore: parseFloat(analyticsData?.avg_percentage || "0"),
    streak: 5, // This could be calculated from exam history
    rank: analyticsData?.batch_rank || 0,
    improvement: parseFloat(analyticsData?.improvement_trend || "0"),
    weeklyGoal: 10, // This could be a user setting or from analytics
    weeklyProgress: Math.min(analyticsData?.total_exams || 0, 10), // Assuming weekly goal is 10
    // studyTime: Math.floor(parseFloat(analyticsData?.avg_percentage || '0') * 2.5), // Estimate study time based on performance
    accuracy: parseFloat(analyticsData?.accuracy_percentage || "0"),
    best_percentage: parseFloat(analyticsData?.best_percentage || "0")
  };

  function formatTime(ms: number) {
    const totalSeconds = Math.max(Math.floor(ms / 1000), 0);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  useEffect(() => {
    const timers: { [key: string]: NodeJS.Timeout } = {};

    if (!questionData?.rows?.length) return;

    questionData.rows.forEach((task: any) => {
      if (task.examStatus === "NOT_STARTED" && task.exam_date && task.start_time) {
        // Interpret exam_date as local (JS auto-converts UTC to local)
        const examDate = new Date(task.exam_date);

        const [startHour, startMinute, startSecond] = task.start_time.split(":").map(Number);

        // Build startDateTime in local timezone
        const startDateTime = new Date(
          examDate.getFullYear(),
          examDate.getMonth(),
          examDate.getDate(),
          startHour,
          startMinute,
          startSecond
        );

        const updateCountdown = () => {
          const now = Date.now();
          const diff = startDateTime.getTime() - now;

          if (diff <= 5 * 60 * 1000 && diff > 0) {
            setCountdown((prev) => ({
              ...prev,
              [task.id]: formatTime(diff)
            }));
          } else if (diff <= 0) {
            setCountdown((prev) => {
              const updated = { ...prev };
              delete updated[task.id];
              return updated;
            });
            refetch();
            clearInterval(timers[task.id]);
          }
        };

        updateCountdown();
        timers[task.id] = setInterval(updateCountdown, 1000);
      } else if (task.examStatus === "ENDED" && task.exam_date && task.end_time) {
        // Calculate end time
        const examDate = new Date(task.exam_date);
        const [endHour, endMinute, endSecond] = task.end_time.split(":").map(Number);

        const endDateTime = new Date(examDate.getFullYear(), examDate.getMonth(), examDate.getDate(), endHour, endMinute, endSecond);

        // Calculate 4 hours after end time
        const resultGenerationTime = new Date(endDateTime.getTime() + 4 * 60 * 60 * 1000);

        // Start countdown 5 minutes before result generation time
        const countdownStartTime = new Date(resultGenerationTime.getTime() - 5 * 60 * 1000);

        const updateEndedCountdown = () => {
          const now = Date.now();
          const timeUntilCountdown = countdownStartTime.getTime() - now;
          const timeUntilResult = resultGenerationTime.getTime() - now;

          if (timeUntilCountdown <= 0 && timeUntilResult > 0) {
            setCountdown((prev) => ({
              ...prev,
              [task.id]: formatTime(timeUntilResult)
            }));
          } else if (timeUntilResult <= 0) {
            setCountdown((prev) => {
              const updated = { ...prev };
              delete updated[task.id];
              return updated;
            });
            refetch();
            clearInterval(timers[task.id]);
          }
        };

        updateEndedCountdown();
        timers[task.id] = setInterval(updateEndedCountdown, 1000);
      }
    });

    return () => {
      Object.values(timers).forEach(clearInterval);
    };
  }, [questionData, refetch]);

  // Voice command handler
  useEffect(() => {
    if (voiceEnabled && "webkitSpeechRecognition" in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.onresult = (event: any) => {
        const command = event.results[event.results.length - 1][0].transcript.toLowerCase();
        if (command.includes("refresh")) {
          refetch();
        }
      };
      recognition.start();
      return () => recognition.stop();
    }
  }, [voiceEnabled, refetch]);

  return (
    <DashboardLayout>
      <div className={`space-y-6 ${darkMode ? "dark" : ""}`}>
        {/* Enhanced Header with Animated Stats */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-primary to-brand-secondary p-8 text-white"
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute left-0 top-0 h-72 w-72 animate-pulse rounded-full bg-white blur-3xl filter" />
            <div className="absolute bottom-0 right-0 h-96 w-96 animate-pulse rounded-full bg-brand-accent blur-3xl filter delay-1000" />
          </div>

          <div className="relative z-10">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <h1 className="text-4xl font-bold">Live Exam Center</h1>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                    <Sparkles className="h-8 w-8 text-yellow-300" />
                  </motion.div>
                </div>
                <p className="text-lg opacity-90">AI-powered exam paper evaluation and feedback</p>
                <p className="mt-1 text-sm opacity-80">Note: Exam results will be generated 10 Minutes after exam completion</p>
                {/* <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  </button>
                  <button
                    onClick={() => setVoiceEnabled(!voiceEnabled)}
                    className={`p-2 rounded-lg transition-colors ${voiceEnabled ? 'bg-green-500/30' : 'bg-white/20 hover:bg-white/30'}`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors">
                    <Bell className="w-5 h-5" />
                  </button>
                </div> */}
              </div>
              {/* <div className="text-right">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-right">
                    <p className="text-3xl font-bold">#{stats.rank}</p>
                    <p className="text-sm opacity-80">All India Rank</p>
                  </div>
                  <Trophy className="w-12 h-12 text-yellow-300" />
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-flex items-center gap-2"
                >
                  <Flame className="w-5 h-5 text-orange-300" />
                  <span className="font-semibold">{stats.streak} Day Streak</span>
                </motion.div>
              </div> */}
            </div>

            {/* Enhanced Stats Grid with Animations */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                {
                  icon: FileCheck,
                  label: "Exams Taken",
                  value: isAnalyticsLoading ? "..." : `${stats.attemptedExams}/${stats.totalExams}`,
                  delay: 0
                },
                {
                  icon: Target,
                  label: "Avg Score",
                  value: isAnalyticsLoading ? "..." : `${stats.averageScore.toFixed(1)}%`,
                  delay: 0.1
                },
                {
                  icon: Zap,
                  label: "Weekly Goal",
                  value: isAnalyticsLoading ? "..." : `${stats.weeklyProgress}/${stats.weeklyGoal}`,
                  delay: 0.2
                },
                {
                  icon: TrendingUp,
                  label: "Improvement",
                  value: isAnalyticsLoading ? "..." : `${stats.improvement >= 0 ? "+" : ""}${stats.improvement.toFixed(1)}%`,
                  delay: 0.3
                },
                {
                  icon: Brain,
                  label: "Accuracy",
                  value: isAnalyticsLoading ? "..." : `${stats.accuracy.toFixed(1)}%`,
                  delay: 0.4
                },
                {
                  icon: Timer,
                  label: "Best Score",
                  value: isAnalyticsLoading ? "..." : `${stats.best_percentage}%`,
                  delay: 0.5
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: stat.delay }}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm transition-all hover:border-white/20"
                >
                  <div className="mb-1 flex items-center gap-2">
                    <stat.icon className="h-4 w-4" />
                    <p className="text-sm">{stat.label}</p>
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Weekly Progress Bar */}
            <div className="mt-6 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium">Weekly Exam Goal</span>
                <span className="text-sm">
                  {stats.weeklyProgress} / {stats.weeklyGoal} exams
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/20">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stats.weeklyProgress / stats.weeklyGoal) * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="relative h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-400"
                >
                  <div className="absolute inset-0 animate-pulse bg-white/30" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Student Analytics Overview */}
        {analyticsData && !isAnalyticsLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-brand-primary/10 p-2">
                  <BarChart2 className="h-6 w-6 text-brand-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Analytics Overview</h2>
                  <p className="text-sm text-gray-600">Your comprehensive performance insights</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-brand-primary">#{analyticsData.batch_rank}</p>
                <p className="text-sm text-gray-600">Batch Rank</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <Trophy className="h-5 w-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-600">Performance</span>
                </div>
                <p className="text-2xl font-bold text-blue-900">{analyticsData.performance_category}</p>
                <p className="text-sm text-blue-700">Overall Rating</p>
              </div>

              <div className="rounded-lg border border-green-100 bg-gradient-to-br from-green-50 to-emerald-50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <Star className="h-5 w-5 text-green-600" />
                  <span className="text-sm font-medium text-green-600">Strongest</span>
                </div>
                <p className="text-2xl font-bold text-green-900">{analyticsData.strongest_subject}</p>
                <p className="text-sm text-green-700">Top Subject</p>
              </div>

              <div className="rounded-lg border border-orange-100 bg-gradient-to-br from-orange-50 to-red-50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <Target className="h-5 w-5 text-orange-600" />
                  <span className="text-sm font-medium text-orange-600">Focus Area</span>
                </div>
                <p className="text-2xl font-bold text-orange-900">{analyticsData.weakest_subject}</p>
                <p className="text-sm text-orange-700">Needs Attention</p>
              </div>

              <div className="rounded-lg border border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-4">
                <div className="mb-2 flex items-center gap-3">
                  <Medal className="h-5 w-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-600">Percentile</span>
                </div>
                <p className="text-2xl font-bold text-purple-900">{analyticsData.batch_percentile}%</p>
                <p className="text-sm text-purple-700">Class Standing</p>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 font-semibold text-gray-900">Performance Metrics</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Best Score:</span>
                    <span className="font-medium text-green-600">{analyticsData.best_percentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Worst Score:</span>
                    <span className="font-medium text-red-600">{analyticsData.worst_percentage}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Top 10% Status:</span>
                    <span className={`font-medium ${analyticsData.in_top_10_percent === "Yes" ? "text-green-600" : "text-orange-600"}`}>
                      {analyticsData.in_top_10_percent}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-gray-50 p-4">
                <h4 className="mb-3 font-semibold text-gray-900">Institution Details</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Batch:</span>
                    <span className="font-medium">{analyticsData.batch_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Target Exam:</span>
                    <span className="font-medium">{analyticsData.target_exam_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Exam Year:</span>
                    <span className="font-medium">{analyticsData.exam_year}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* AI Recommendations Section */}
        {/* {showAIRecommendations && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 rounded-2xl p-6 border border-brand-primary/20"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-primary/20 rounded-lg">
                  <Bot className="w-6 h-6 text-brand-primary" />
                </div>
                <h2 className="text-xl font-semibold">AI Recommendations</h2>
              </div>
              <button
                onClick={() => setShowAIRecommendations(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {questionData?.rows?.slice(0, 3).map((exam: any, index: number) => (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-yellow-500" />
                      <span className="text-xs font-medium text-brand-primary">
                        {85 + index * 5}% Match
                      </span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">
                      +{10 + index * 5}% Expected
                    </span>
                  </div>

                  <h3 className="font-medium text-gray-900 mb-2">{exam.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {exam.examStatus === "NOT_STARTED"
                      ? "Upcoming exam - prepare well for this topic"
                      : exam.examStatus === "STARTED"
                        ? "Exam in progress - join now to participate"
                        : "Review your performance and learn from mistakes"
                    }
                  </p>

                  <button
                    onClick={() => {
                      if (exam.examStatus === "NOT_STARTED" || exam.examStatus === "STARTED") {
                        navigate("/exam-instructions", {
                          state: {
                            examId: exam.id,
                            examDate: exam.exam_date,
                            startTime: exam.start_time,
                            endTime: exam.end_time,
                            examName: exam.name,
                            examType: exam.exam_type,
                            totalQuestions: exam.total_questions,
                            totalMarks: exam.total_marks,
                            duration: exam.duration
                          }
                        });
                      } else if (exam.show_score === 1 && exam.process_status === "COMPLETED") {
                        navigate(`/mcq-exam/${exam.id}`);
                      }
                    }}
                    className="w-full px-3 py-2 bg-brand-primary text-white rounded-lg hover:bg-brand-secondary transition-colors text-sm font-medium"
                  >
                    {exam.examStatus === "NOT_STARTED" || exam.examStatus === "STARTED"
                      ? "Join Exam"
                      : exam.show_score === 1 && exam.process_status === "COMPLETED"
                        ? "View Results"
                        : "View Details"
                    }
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )} */}

        {/* Enhanced Quick Actions */}
        {/* <div className="flex gap-4 flex-wrap">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => refetch()}
            className="group flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100"
            disabled={isLoading}
          >
            <RefreshCw className={`w-5 h-5 text-brand-primary ${isLoading ? 'animate-spin' : 'group-hover:rotate-180'} transition-transform`} />
            <span className="font-medium">Refresh</span>
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100"
          >
            <BarChart2 className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            <span className="font-medium">Analytics</span>
            <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs rounded-full">New</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl shadow-sm hover:shadow-lg transition-all border border-amber-200"
          >
            <Crown className="w-5 h-5 text-amber-600 group-hover:animate-bounce" />
            <span className="font-medium text-amber-900">Leaderboard</span>
            <span className="text-xs text-amber-700">Top 5%</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100"
          >
            <Calendar className="w-5 h-5 text-green-600" />
            <span className="font-medium">Schedule</span>
          </motion.button>
        </div> */}

        {/* Enhanced Filters with View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search exams, topics, or subjects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border-2 border-gray-200 py-3 pl-12 pr-4 transition-all focus:border-transparent focus:ring-2 focus:ring-brand-primary"
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <XCircle className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="rounded-lg border-2 border-gray-200 bg-white px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-brand-primary"
              >
                <option value="">All Exams</option>
                <option value="ENDED">Ended Exams</option>
                <option value="NOT_STARTED">Not Started Exams</option>
                <option value="STARTED">In Progress Exams</option>
              </select>

              {/* View Toggle */}
              {/* <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setSelectedView('grid')}
                  className={`p-2 rounded ${selectedView === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <GridIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSelectedView('list')}
                  className={`p-2 rounded ${selectedView === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div> */}
            </div>
          </div>
        </motion.div>

        {/* Enhanced Exam List */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {isLoading ? (
            <EmptyState type="loading" />
          ) : error ? (
            <EmptyState
              type="error"
              title="Failed to load exams"
              errorMessage={error instanceof Error ? error.message : "An error occurred while loading exams"}
            />
          ) : !questionData?.rows?.length ? (
            <EmptyState type="empty" title="No exams available" description="There are no exams matching the selected filter" />
          ) : (
            <>
              {/* Grid layout for exam cards */}
              <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 lg:grid-cols-3">
                {questionData?.rows?.map((task: any) => (
                  <TestCard
                    key={task.id}
                    test={task}
                    countdown={countdown[task.id]}
                    onStart={(test) =>
                      navigate("/exam-instructions", {
                        state: {
                          examId: test.id,
                          examDate: test.exam_date,
                          startTime: test.start_time,
                          endTime: test.end_time,
                          examName: test.name,
                          examType: test.exam_type,
                          totalQuestions: test.total_questions,
                          totalMarks: test.total_marks,
                          duration: test.duration
                        }
                      })
                    }
                    onViewResults={(testId) => navigate(`/mcq-exam/${testId}`)}
                  />
                ))}
              </div>

              {/* Pagination */}
              {questionData?.count > limit && (
                <div className="border-t border-gray-200 p-6">
                  <Pagination
                    currentPage={page}
                    totalPages={Math.ceil((questionData?.count || 0) / limit)}
                    onPageChange={setPage}
                    inputShowLimit={5}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

interface TestCardProps {
  test: any;
  onStart: (test: any) => void;
  onViewResults: (testId: string) => void;
  countdown?: string;
}

function TestCard({ test, onStart, onViewResults, countdown }: TestCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const title = test.name || test.title || "Untitled Test";
  const type = test.exam_type || test.type || "other";
  const questions = test.total_questions ?? test.questions ?? 0;
  const duration = test.duration ?? 0;
  const difficulty = test.difficulty || "medium";
  const isPremium = test.isPremium || test.premium || false;
  const attempted = test.process_status === "COMPLETED" || !!test.exam_result;
  const score = test.exam_result?.score ?? test.score;
  const totalScore = test.exam_result?.total_score ?? test.exam_result?.totalScore ?? test.totalScore;

  const lastAttempted = test.exam_result?.last_attempted ?? test.lastAttempted;
  const subject = test.subject;
  const year = test.year;

  // Calculate if exam can be started (within 5 minutes of start time)
  const canStartExam = () => {
    if (!test.exam_date || !test.start_time) return false;

    const examDate = new Date(test.exam_date);
    const [startHour, startMinute, startSecond] = test.start_time.split(":").map(Number);

    const startDateTime = new Date(examDate.getFullYear(), examDate.getMonth(), examDate.getDate(), startHour, startMinute, startSecond);

    const now = new Date();
    const timeDiff = startDateTime.getTime() - now.getTime();

    // Allow starting if within 5 minutes (5 * 60 * 1000 milliseconds) or if exam has already started
    return timeDiff <= 5 * 60 * 1000;
  };

  // Format date range
  const formatDateRange = () => {
    if (!test.exam_date) return null;

    const examDate = new Date(test.exam_date);
    const startTime = test.start_time ? test.start_time.slice(0, 5) : "";
    const endTime = test.end_time ? test.end_time.slice(0, 5) : "";

    const dateStr = examDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });

    if (startTime && endTime) {
      return `${dateStr} • ${startTime} - ${endTime}`;
    } else if (startTime) {
      return `${dateStr} • ${startTime}`;
    }

    return dateStr;
  };

  const isStartButtonDisabled = !canStartExam() && test.examStatus !== "STARTED";

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border-green-200";
      case "medium":
        return "bg-gradient-to-r from-amber-100 to-yellow-100 text-amber-700 border-amber-200";
      case "hard":
        return "bg-gradient-to-r from-red-100 to-pink-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getTestIcon = (type: string) => {
    switch (type) {
      case "prelims-gs":
      case "prelims-csat":
        return <BookOpen className="h-5 w-5" />;
      case "mains-essay":
      case "mains-gs":
        return <PenTool className="h-5 w-5" />;
      case "topic-wise":
        return <Target className="h-5 w-5" />;
      case "previous-year":
        return <History className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-2xl"
    >
      {/* Animated Background Gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 opacity-0"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.5 }}
              className="rounded-lg bg-brand-primary/10 p-2"
            >
              {getTestIcon(type)}
            </motion.div>
            <span className={`rounded-full border px-3 py-1 text-xs ${getDifficultyColor(difficulty)}`}>{difficulty}</span>
            {isPremium && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1 rounded-full border border-amber-200 bg-gradient-to-r from-yellow-100 to-amber-100 px-3 py-1 text-xs text-amber-700"
              >
                <Crown className="h-3 w-3" />
                Premium
              </motion.span>
            )}
          </div>
          {attempted && (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="rounded-full bg-green-100 p-1.5">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </motion.div>
          )}
        </div>

        <h3 className="mb-2 text-lg font-semibold text-gray-900">{title}</h3>

        {subject && (
          <div className="mb-3 flex items-center gap-2">
            <span className="text-sm text-gray-600">{subject}</span>
            {year && <span className="text-xs text-gray-400">• {year}</span>}
          </div>
        )}

        {/* Date Range Display */}
        {formatDateRange() && (
          <div className="mb-3 flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-2">
            <Calendar className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">{formatDateRange()}</span>
          </div>
        )}

        <div className="mb-4 flex items-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-brand-primary" />
            <span className="font-medium">{questions}</span>
            <span className="text-gray-400">Questions</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-brand-primary" />
            <span className="font-medium">{duration}</span>
            <span className="text-gray-400">mins</span>
          </div>
        </div>

        {/* Countdown timer if present */}
        {countdown && (
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <Timer className="h-4 w-4" />
            Starts in: {countdown}
          </div>
        )}

        {test.process_status === "COMPLETED" && test.exam_result && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 rounded-lg bg-gray-50 p-3">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-medium text-gray-600">Score</span>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900">
                  {test.exam_result.percentage ?? Math.round((test.exam_result.score / (test.total_marks || 1)) * 100)}%
                </span>
                <span className="text-xs text-gray-500">
                  ({test.exam_result.score}/{test.total_marks})
                </span>
              </div>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${test.exam_result.percentage ?? (test.exam_result.score / (test.total_marks || 1)) * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary"
              >
                <div className="absolute inset-0 animate-pulse bg-white/30" />
              </motion.div>
            </div>
            {/* Optionally, add more details here */}
          </motion.div>
        )}

        {/* Spacer to push button to bottom */}
        <div className="flex-1" />

        <div className="mt-4 flex gap-2">
          {test.process_status === "COMPLETED" ? (
            <>
              {test?.show_score === 1 && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onViewResults(test.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-200"
                >
                  <Eye className="h-4 w-4" />
                  Results
                </motion.button>
              )}
            </>
          ) : test.examStatus === "ENDED" ? (
            <div className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-center text-sm font-medium text-gray-500">
              <CheckCircle className="h-4 w-4 text-gray-400" />
              Exam Ended
            </div>
          ) : (
            <div className="w-full">
              <motion.button
                whileHover={!isStartButtonDisabled ? { scale: 1.02 } : {}}
                whileTap={!isStartButtonDisabled ? { scale: 0.98 } : {}}
                onClick={() => !isStartButtonDisabled && onStart(test)}
                disabled={isStartButtonDisabled}
                className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium transition-all ${
                  isStartButtonDisabled
                    ? "cursor-not-allowed bg-gray-300 text-gray-500"
                    : isPremium
                      ? "bg-gradient-to-r from-amber-400 to-orange-400 text-white hover:shadow-lg"
                      : "bg-gradient-to-r from-brand-primary to-brand-secondary text-white hover:shadow-lg"
                }`}
              >
                {isStartButtonDisabled ? (
                  <>
                    <Lock className="h-4 w-4" />
                    Waiting for Start Time
                  </>
                ) : (
                  <>
                    <PlayCircle className="h-4 w-4" />
                    {test.examStatus === "STARTED" ? "Join Test" : "Start Test"}
                  </>
                )}
              </motion.button>

              {isStartButtonDisabled && <div className="mt-2 text-center text-xs text-gray-500">Available 5 minutes before start time</div>}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
