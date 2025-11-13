import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Video,
  Users,
  FileText,
  Brain,
  MessageSquare,
  HelpCircle,
  CheckSquare,
  Play,
  PlayCircle,
  Download,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Mic,
  Send,
  AlertCircle,
  CheckCircle,
  Timer,
  Award,
  Target,
  Zap,
  ChevronRight,
  Lock,
  Unlock,
  Star,
  TrendingUp,
  BarChart3,
  Activity,
  Headphones,
  Monitor,
  Wifi,
  WifiOff,
  Circle,
  BookMarked,
  ClipboardList,
  MessageCircle,
  Bot,
  Ticket,
  ListChecks,
  FileCheck,
  Youtube,
  Tv,
  Cast
} from "lucide-react";

// Section Card Component
const SectionCard = ({ section, delay = 0 }) => {
  const Icon = section.icon;
  const navigate = useNavigate();

  return (
    <motion.div
      className={`relative rounded-xl border-2 bg-white p-6 ${
        section.isLocked ? "border-gray-200 opacity-75" : "cursor-pointer border-gray-200 hover:border-brand-primary/30"
      } transition-all`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={!section.isLocked ? { y: -3 } : {}}
      onClick={() => !section.isLocked && section.onClick && section.onClick()}
    >
      {section.isLocked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-gray-100/50">
          <Lock className="h-8 w-8 text-gray-400" />
        </div>
      )}

      <div className="mb-4 flex items-start justify-between">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${section.color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        {section.badge && <span className={`rounded-full px-2 py-1 text-xs font-medium ${section.badgeColor}`}>{section.badge}</span>}
      </div>

      <h3 className="mb-2 font-semibold text-gray-800">{section.title}</h3>
      <p className="mb-4 text-sm text-gray-600">{section.description}</p>

      {section.stats && (
        <div className="mb-4 grid grid-cols-2 gap-3">
          {section.stats.map((stat, idx) => (
            <div key={idx} className="rounded-lg bg-gray-50 p-2 text-center">
              <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {section.progress !== undefined && (
        <div className="mb-4">
          <div className="mb-1 flex items-center justify-between text-xs text-gray-600">
            <span>Progress</span>
            <span>{section.progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${section.progress}%` }}
              transition={{ duration: 1, delay: delay + 0.3 }}
            />
          </div>
        </div>
      )}

      <button
        className={`flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors ${
          section.isLocked
            ? "cursor-not-allowed bg-gray-100 text-gray-400"
            : "bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white"
        }`}
        disabled={section.isLocked}
      >
        {section.buttonText}
        {!section.isLocked && <ChevronRight className="h-4 w-4" />}
      </button>
    </motion.div>
  );
};

// Quick Info Widget
const QuickInfoWidget = ({ dayInfo }) => {
  return (
    <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-4">
      {[
        { icon: Calendar, label: "Day", value: `Day ${dayInfo.dayNumber}` },
        { icon: Clock, label: "Duration", value: dayInfo.duration },
        { icon: Target, label: "Topics", value: dayInfo.topicCount },
        { icon: Activity, label: "Activities", value: dayInfo.activityCount }
      ].map((item, idx) => (
        <motion.div
          key={idx}
          className="rounded-lg border border-gray-200 bg-white p-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.1 }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
              <item.icon className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">{item.label}</p>
              <p className="font-semibold text-gray-800">{item.value}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// Live Class Widget
const LiveClassWidget = ({ liveClass }) => {
  if (!liveClass) return null;

  return (
    <motion.div
      className="mb-6 rounded-xl bg-gradient-to-r from-red-500 to-red-600 p-6 text-white"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <Wifi className="h-6 w-6" />
            </div>
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-white"></span>
            </span>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Live Class in Progress</h3>
            <p className="text-sm text-white/90">
              {liveClass.topic} with {liveClass.instructor}
            </p>
          </div>
        </div>
        <button className="rounded-lg bg-white px-6 py-3 font-medium text-red-600 transition-colors hover:bg-white/90">Join Now</button>
      </div>
    </motion.div>
  );
};

export function DayContentPage() {
  const { courseId, dayNumber } = useParams();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState(null);

  // Sample day information (in real app, fetch based on courseId and dayNumber)
  const dayInfo = {
    dayNumber: dayNumber || "1",
    date: "March 15, 2024",
    topic: "Ancient India - Indus Valley Civilization",
    duration: "4 hours",
    topicCount: "5 Topics",
    activityCount: "8 Activities",
    weekNumber: 1,
    weekTheme: "Foundation & Ancient History",
    course: courseId === "prelims" ? "UPSC Prelims" : "UPSC Mains"
  };

  // Sample live class info
  const liveClass = {
    isLive: true,
    topic: "Indus Valley Civilization - Architecture & Town Planning",
    instructor: "Dr. Rajesh Kumar",
    startTime: "10:00 AM",
    duration: "90 minutes",
    students: 245
  };

  // Content sections
  const sections = [
    {
      id: "recorded-videos",
      title: "Video Recorded Content",
      description: "Access pre-recorded lectures and explanations",
      icon: Youtube,
      color: "from-red-500 to-red-600",
      buttonText: "Watch Videos",
      badge: "5 Videos",
      badgeColor: "bg-red-100 text-red-700",
      stats: [
        { value: "3h 45m", label: "Total Duration" },
        { value: "2/5", label: "Completed" }
      ],
      progress: 40,
      isLocked: false,
      onClick: () => navigate(`/course/${courseId}/day/${dayNumber}/video-lessons`)
    },
    {
      id: "live-class",
      title: "Live Video Class",
      description: "Join interactive live sessions with instructors",
      icon: Tv,
      color: "from-blue-500 to-blue-600",
      buttonText: "View Schedule",
      badge: "Live Now",
      badgeColor: "bg-red-100 text-red-700",
      stats: [
        { value: "10:00 AM", label: "Next Class" },
        { value: "90 min", label: "Duration" }
      ],
      isLocked: false,
      onClick: () => navigate(`/course/${courseId}/live-class/live-${dayNumber}`)
    },
    {
      id: "study-materials",
      title: "Study Materials",
      description: "Download PDFs, notes, and reference materials",
      icon: FileText,
      color: "from-green-500 to-green-600",
      buttonText: "Access Materials",
      badge: "12 Files",
      badgeColor: "bg-green-100 text-green-700",
      stats: [
        { value: "8", label: "PDFs" },
        { value: "4", label: "Notes" }
      ],
      progress: 75,
      isLocked: false,
      onClick: () => navigate(`/course/${courseId}/day/${dayNumber}/study-materials`)
    },
    {
      id: "quiz",
      title: "Quiz (Test)",
      description: "Test your understanding with topic-wise quizzes",
      icon: ClipboardList,
      color: "from-purple-500 to-purple-600",
      buttonText: "Start Quiz",
      badge: "3 Quizzes",
      badgeColor: "bg-purple-100 text-purple-700",
      stats: [
        { value: "50", label: "Questions" },
        { value: "1/3", label: "Attempted" }
      ],
      progress: 33,
      isLocked: false,
      onClick: () => navigate(`/test`)
    },
    {
      id: "ai-chat",
      title: "AI Chat Assistant",
      description: "Get instant answers and explanations from AI",
      icon: Bot,
      color: "from-indigo-500 to-indigo-600",
      buttonText: "Open AI Chat",
      badge: "Available 24/7",
      badgeColor: "bg-indigo-100 text-indigo-700",
      stats: [
        { value: "∞", label: "Questions" },
        { value: "Instant", label: "Response" }
      ],
      isLocked: false,
      onClick: () => navigate(`/ai-chat-assistant`)
    },
    {
      id: "doubts",
      title: "Doubts (Ticketing/AI)",
      description: "Ask questions and get help from instructors or AI",
      icon: HelpCircle,
      color: "from-orange-500 to-orange-600",
      buttonText: "Ask Doubt",
      badge: "2 Pending",
      badgeColor: "bg-orange-100 text-orange-700",
      stats: [
        { value: "5", label: "Asked" },
        { value: "3", label: "Resolved" }
      ],
      isLocked: false,
      onClick: () => navigate(`/mentor`)
    },
    {
      id: "tasks",
      title: "Tasks",
      description: "Complete assignments and practice exercises",
      icon: ListChecks,
      color: "from-teal-500 to-teal-600",
      buttonText: "View Tasks",
      badge: "4 Tasks",
      badgeColor: "bg-teal-100 text-teal-700",
      stats: [
        { value: "2/4", label: "Completed" },
        { value: "Today", label: "Due Date" }
      ],
      progress: 50,
      isLocked: false,
      onClick: () => navigate(`/tasks`)
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          className="rounded-2xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent p-6 text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button onClick={() => navigate(-1)} className="mb-4 flex items-center gap-2 text-white/80 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to Schedule
          </button>

          <div className="flex items-start justify-between">
            <div>
              <p className="mb-1 text-sm text-white/80">
                {dayInfo.course} • Week {dayInfo.weekNumber} - {dayInfo.weekTheme}
              </p>
              <h1 className="mb-2 text-2xl font-bold">
                Day {dayInfo.dayNumber}: {dayInfo.topic}
              </h1>
              <p className="text-white/90">{dayInfo.date}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm">{dayInfo.duration}</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Info */}
        <QuickInfoWidget dayInfo={dayInfo} />

        {/* Live Class Alert */}
        {liveClass.isLive && <LiveClassWidget liveClass={liveClass} />}

        {/* Content Sections Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sections.map((section, idx) => (
            <SectionCard key={section.id} section={section} delay={idx * 0.1} />
          ))}
        </div>

        {/* Progress Summary */}
        <motion.div
          className="rounded-xl border border-gray-200 bg-white p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
            <BarChart3 className="h-5 w-5 text-brand-primary" />
            Today's Progress
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <p className="mb-2 text-sm text-gray-600">Overall Completion</p>
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                    <motion.div
                      className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
                      initial={{ width: 0 }}
                      animate={{ width: "45%" }}
                      transition={{ duration: 1, delay: 0.8 }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700">45%</span>
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-600">Time Spent</p>
              <p className="text-2xl font-bold text-gray-800">2h 15m</p>
            </div>

            <div>
              <p className="mb-2 text-sm text-gray-600">Activities Completed</p>
              <p className="text-2xl font-bold text-gray-800">4/8</p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
