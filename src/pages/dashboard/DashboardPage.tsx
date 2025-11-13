import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { motion, AnimatePresence } from "framer-motion";
import { LevelProgress, DailyStreak, QuestLog, Achievements, RewardPopup } from "../../components/GameElements";
import { useGameStore } from "../../store/useGameStore";
import {
  TrendingUp,
  BookOpen,
  Target,
  Clock,
  Calendar,
  Brain,
  ChevronRight,
  Play,
  FileText,
  Video,
  Headphones,
  CheckCircle,
  AlertCircle,
  Star,
  GraduationCap,
  BarChart2,
  Book,
  Users,
  Activity,
  Zap,
  Shield,
  Award,
  MessageSquare,
  Bell,
  Globe,
  Cpu,
  ArrowUp,
  ArrowDown,
  Timer,
  Sparkles,
  Eye,
  TrendingDown,
  Loader2,
  BrainCircuit,
  Network,
  Atom,
  Waves,
  PieChart,
  LineChart,
  Signal,
  Wifi,
  WifiOff,
  RefreshCw,
  Download,
  Upload,
  Folder,
  FolderOpen,
  PlayCircle,
  PauseCircle,
  BookMarked,
  Library,
  Archive,
  Search,
  Filter,
  Grid,
  List,
  Layers,
  Database,
  Mic,
  Bookmark,
  Share2,
  ExternalLink,
  ChevronLeft,
  MoreVertical,
  Compass,
  Map,
  CircuitBoard,
  Hexagon,
  Pentagon,
  Triangle,
  Square,
  Circle,
  Flame,
  File
} from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line, Bar, Doughnut, Radar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

// Animated Counter Component
const AnimatedCounter = ({
  value,
  duration = 1000,
  prefix = "",
  suffix = ""
}: {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const startTime = useRef(Date.now());
  const startValue = useRef(displayValue);

  useEffect(() => {
    const animate = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime.current) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = startValue.current + (value - startValue.current) * easeOutQuart;

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    startTime.current = Date.now();
    startValue.current = displayValue;
    animate();
  }, [value, duration]);

  return (
    <span>
      {prefix}
      {Math.round(displayValue)}
      {suffix}
    </span>
  );
};

// Futuristic Card Component
const FuturisticCard = ({
  children,
  className = "",
  delay = 0,
  neonGlow = false
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  neonGlow?: boolean;
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, type: "spring", stiffness: 100 }}
      whileHover={{ y: -5 }}
      style={{
        background: `
          radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, 
            rgba(16, 172, 139, 0.15) 0%, 
            transparent 60%
          ),
          linear-gradient(135deg, 
            rgba(255, 255, 255, 0.98) 0%, 
            rgba(255, 255, 255, 0.95) 100%
          )
        `,
        backdropFilter: "blur(10px)",
        boxShadow: neonGlow ? "0 0 30px rgba(16, 172, 139, 0.3), 0 8px 32px 0 rgba(9, 77, 136, 0.1)" : "0 8px 32px 0 rgba(9, 77, 136, 0.1)"
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/5 via-transparent to-brand-secondary/5" />
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-brand-secondary/20 to-transparent" />
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-brand-primary/20 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-brand-secondary/20 to-transparent" />
      {children}
    </motion.div>
  );
};

// Holographic Section Header
const SectionHeader = ({
  icon: Icon,
  title,
  subtitle,
  action
}: {
  icon: any;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <motion.div className="relative" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary opacity-50 blur-xl" />
        </motion.div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
      </div>
      {action && (
        <motion.button
          className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-secondary"
          whileHover={{ x: 5 }}
        >
          {action}
          <ChevronRight className="h-4 w-4" />
        </motion.button>
      )}
    </div>
  );
};

// Resource Card Component
const ResourceCard = ({ resource, type, delay = 0 }: { resource: any; type: string; delay?: number }) => {
  const getIcon = () => {
    switch (type) {
      case "pdf":
        return FileText;
      case "video":
        return PlayCircle;
      case "audio":
        return Headphones;
      case "article":
        return BookOpen;
      default:
        return File;
    }
  };

  const Icon = getIcon();

  return (
    <motion.div
      className="group relative cursor-pointer rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-primary/30"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -3 }}
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-br from-brand-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${
            type === "pdf"
              ? "bg-red-100 text-red-600"
              : type === "video"
                ? "bg-blue-100 text-blue-600"
                : type === "audio"
                  ? "bg-purple-100 text-purple-600"
                  : "bg-green-100 text-green-600"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="mb-1 truncate font-semibold text-gray-800">{resource.title}</h3>
          <p className="mb-3 line-clamp-2 text-sm text-gray-600">{resource.description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {resource.duration || resource.pages || resource.size}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {resource.views} views
              </span>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                className="rounded-lg p-1.5 transition-colors hover:bg-gray-100"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Bookmark className="h-4 w-4 text-gray-600" />
              </motion.button>
              <motion.button
                className="rounded-lg p-1.5 transition-colors hover:bg-gray-100"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Download className="h-4 w-4 text-gray-600" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {resource.isNew && (
        <span className="absolute -right-2 -top-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-2 py-1 text-xs font-medium text-white">
          NEW
        </span>
      )}
    </motion.div>
  );
};

// Quick Stats Widget
const QuickStats = () => {
  const stats = [
    { label: "Courses Enrolled", value: 12, change: "+2", trend: "up", icon: BookOpen },
    { label: "Completed", value: 8, change: "+1", trend: "up", icon: CheckCircle },
    { label: "Hours Studied", value: 256, change: "+12", trend: "up", icon: Clock },
    { label: "Avg Score", value: 87, change: "+5%", trend: "up", icon: Target }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat, idx) => (
        <motion.div
          key={idx}
          className="relative overflow-hidden rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
        >
          <div className="mb-2 flex items-center justify-between">
            <stat.icon className="h-5 w-5 text-gray-600" />
            <span className={`flex items-center gap-1 text-xs font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
              {stat.trend === "up" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
              {stat.change}
            </span>
          </div>
          <div className="text-2xl font-bold text-gray-800">
            <AnimatedCounter value={stat.value} suffix={stat.label === "Avg Score" ? "%" : ""} />
          </div>
          <p className="mt-1 text-xs text-gray-600">{stat.label}</p>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gray-200">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary"
              initial={{ width: 0 }}
              animate={{ width: `${stat.trend === "up" ? 100 : 50}%` }}
              transition={{ delay: idx * 0.1 + 0.5, duration: 1 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export function DashboardPage() {
  const navigate = useNavigate();
  const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");

  const subjects = ["Indian Polity", "Economics", "Geography", "History"];

  const upcomingClasses = [
    {
      id: 1,
      subject: "Indian Polity",
      topic: "Constitutional Framework++",
      time: "10:00 AM",
      duration: "2 hours",
      instructor: "Dr. Rajesh Kumar"
    },
    {
      id: 2,
      subject: "Economics",
      topic: "Monetary Policy",
      time: "2:00 PM",
      duration: "1.5 hours",
      instructor: "Prof. Sarah Williams"
    }
  ];

  const tasks = [
    {
      id: 1,
      title: "Indian Economy Analysis",
      type: "assignment",
      dueDate: "2025-02-15",
      priority: "high",
      status: "in_progress"
    },
    {
      id: 2,
      title: "Geography Mock Test",
      type: "test",
      dueDate: "2025-02-16",
      priority: "high",
      status: "pending"
    }
  ];

  const recommendedResources = [
    {
      id: 1,
      title: "Constitutional Law Complete Guide",
      type: "document",
      duration: "2 hours",
      rating: 4.8
    },
    {
      id: 2,
      title: "Economic Reforms Lecture Series",
      type: "video",
      duration: "1.5 hours",
      rating: 4.6
    },
    {
      id: 3,
      title: "Geography Concepts Audio Course",
      type: "audio",
      duration: "3 hours",
      rating: 4.7
    }
  ];

  // Sample resources data from DashboardDummy
  const pdfResources = [
    {
      id: 1,
      title: "Indian Constitution - Complete Guide",
      description: "Comprehensive study material covering all articles and amendments",
      pages: "450 pages",
      views: 1234,
      isNew: true
    },
    {
      id: 2,
      title: "Economics Fundamentals",
      description: "Basic concepts of micro and macroeconomics for UPSC",
      pages: "320 pages",
      views: 892,
      isNew: false
    },
    {
      id: 3,
      title: "Modern History Notes",
      description: "From 1857 to Independence - detailed analysis",
      pages: "280 pages",
      views: 1567,
      isNew: false
    },
    {
      id: 4,
      title: "Geography Climate Systems",
      description: "Understanding weather patterns and climate change",
      pages: "195 pages",
      views: 743,
      isNew: true
    }
  ];

  const videoResources = [
    {
      id: 1,
      title: "Constitutional Law Explained",
      description: "Video series on fundamental rights and duties",
      duration: "2h 30m",
      views: 3421,
      isNew: true
    },
    {
      id: 2,
      title: "Economic Survey Analysis",
      description: "Detailed breakdown of latest economic survey",
      duration: "1h 45m",
      views: 2103,
      isNew: true
    },
    {
      id: 3,
      title: "Ancient History Documentary",
      description: "Indus Valley to Gupta Period",
      duration: "3h 15m",
      views: 1876,
      isNew: false
    },
    {
      id: 4,
      title: "Current Affairs Weekly",
      description: "Important news and analysis for UPSC",
      duration: "45m",
      views: 4532,
      isNew: true
    }
  ];

  const questionPapers = [
    {
      id: 1,
      title: "UPSC Prelims 2023",
      description: "Complete paper with detailed solutions",
      pages: "120 pages",
      views: 5672,
      year: 2023
    },
    { id: 2, title: "UPSC Mains 2023", description: "All papers with model answers", pages: "350 pages", views: 4321, year: 2023 },
    { id: 3, title: "UPSC Prelims 2022", description: "Question paper and answer key", pages: "115 pages", views: 3890, year: 2022 },
    { id: 4, title: "Mock Test Series 2024", description: "Latest pattern based mock tests", pages: "200 pages", views: 2156, year: 2024 }
  ];

  const studyMaterials = [
    {
      id: 1,
      title: "NCERT Summary Notes",
      description: "Class 6-12 consolidated notes for UPSC",
      size: "15 MB",
      views: 6789,
      isNew: false
    },
    {
      id: 2,
      title: "Current Affairs Compilation",
      description: "Monthly current affairs with MCQs",
      size: "8 MB",
      views: 4532,
      isNew: true
    },
    { id: 3, title: "Essay Writing Guide", description: "Tips and sample essays for mains", size: "5 MB", views: 3210, isNew: false },
    {
      id: 4,
      title: "Ethics Case Studies",
      description: "Real-world ethical dilemmas and solutions",
      size: "12 MB",
      views: 2876,
      isNew: true
    }
  ];

  // Learning paths
  const learningPaths = [
    { id: 1, title: "UPSC Beginner Track", progress: 45, modules: 12, icon: Compass, color: "from-blue-500 to-blue-600" },
    { id: 2, title: "Advanced Geography", progress: 78, modules: 8, icon: Globe, color: "from-green-500 to-green-600" },
    { id: 3, title: "Ethics & Governance", progress: 62, modules: 10, icon: Shield, color: "from-purple-500 to-purple-600" },
    { id: 4, title: "Current Affairs Pro", progress: 92, modules: 6, icon: Zap, color: "from-orange-500 to-orange-600" }
  ];

  // Performance data for charts (from DashboardPage_old)
  const performanceData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Current"],
    datasets: [
      {
        label: "Overall Progress",
        data: [65, 70, 75, 82, 85],
        borderColor: "rgb(9, 77, 136)",
        backgroundColor: "rgba(9, 77, 136, 0.1)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  const subjectProgressData = {
    labels: subjects,
    datasets: [
      {
        label: "Subject Progress",
        data: [85, 75, 80, 70],
        backgroundColor: "rgba(9, 77, 136, 0.8)"
      }
    ]
  };

  // Weekly performance data for mini chart
  const weeklyPerformanceData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Study Hours",
        data: [3, 4, 2, 5, 4, 6, 3],
        borderColor: "rgb(9, 77, 136)",
        backgroundColor: "rgba(9, 77, 136, 0.1)",
        tension: 0.4,
        fill: true
      }
    ]
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl">
        <div className="space-y-8">
          {/* Gamification Elements */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <LevelProgress />
            <DailyStreak />
            <QuestLog />
          </div>

          {/* Welcome Section with Futuristic Design */}
          <motion.div
            className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent text-white"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute right-0 top-0 h-96 w-96 -translate-y-48 translate-x-48 transform rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-32 translate-y-32 transform rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10 p-4">
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h1 className="mb-2 text-3xl font-bold">Welcome back, {userData.name || "Student"}! 👋</h1>
                  <p className="opacity-90">Here's your learning progress for today</p>
                </div>
                <button
                  onClick={() => navigate("/test")}
                  className="rounded-lg bg-white px-6 py-3 font-medium text-[#094d88] transition-colors hover:bg-[#094d88]/5"
                >
                  Take Assessment
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
                {[
                  { icon: Target, label: "Overall Progress", value: "85%", change: "+5% this week" },
                  { icon: Clock, label: "Study Hours", value: "128h", change: "12h this week" },
                  { icon: CheckCircle, label: "Tasks Completed", value: "45/60", change: "75% completion" },
                  { icon: BarChart2, label: "Test Score Avg.", value: "82%", change: "+3% improvement" }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="rounded-xl bg-white/10 p-4 backdrop-blur-sm"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <stat.icon className="h-5 w-5" />
                      <span>{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm opacity-80">{stat.change}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <QuickStats />

          {/* Learning Paths */}
          <FuturisticCard className="rounded-2xl p-6" delay={0.2}>
            <SectionHeader
              icon={Map}
              title="Your Learning Paths"
              subtitle="Track your progress across different subjects"
              action="View All Paths"
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {learningPaths.map((path, idx) => (
                <motion.div
                  key={path.id}
                  className="group relative cursor-pointer rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4 transition-all hover:border-brand-primary/30"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -3 }}
                >
                  <div
                    className={`h-10 w-10 rounded-lg bg-gradient-to-br ${path.color} mb-3 flex items-center justify-center text-white transition-transform group-hover:scale-110`}
                  >
                    <path.icon className="h-5 w-5" />
                  </div>

                  <h3 className="mb-1 font-semibold text-gray-800">{path.title}</h3>
                  <p className="mb-3 text-xs text-gray-600">{path.modules} modules</p>

                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200">
                    <motion.div
                      className={`absolute left-0 top-0 h-full bg-gradient-to-r ${path.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${path.progress}%` }}
                      transition={{ delay: idx * 0.1 + 0.5, duration: 1 }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-600">{path.progress}% complete</p>
                </motion.div>
              ))}
            </div>
          </FuturisticCard>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Resources Section (2 columns) */}
            <div className="space-y-8 lg:col-span-2">
              {/* Study Resources Section */}
              <FuturisticCard className="rounded-2xl p-6" delay={0.3}>
                <SectionHeader
                  icon={Library}
                  title="Study Resources"
                  subtitle="Access your learning materials"
                  action="View All Resources"
                />

                {/* Resource Filters */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {["all", "pdf", "video", "audio"].map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                          selectedCategory === category
                            ? "bg-gradient-to-r from-brand-primary to-brand-secondary text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`rounded-lg p-2 transition-colors ${
                        viewMode === "grid" ? "bg-brand-primary text-white" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`rounded-lg p-2 transition-colors ${
                        viewMode === "list" ? "bg-brand-primary text-white" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* PDF Resources */}
                <div className="mb-6">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <FileText className="h-4 w-4" />
                    PDF Materials
                  </h3>
                  <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-4`}>
                    {pdfResources.slice(0, 2).map((resource, idx) => (
                      <ResourceCard key={resource.id} resource={resource} type="pdf" delay={idx * 0.1} />
                    ))}
                  </div>
                </div>

                {/* Video Resources */}
                <div>
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700">
                    <Video className="h-4 w-4" />
                    Video Lectures
                  </h3>
                  <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-4`}>
                    {videoResources.slice(0, 2).map((resource, idx) => (
                      <ResourceCard key={resource.id} resource={resource} type="video" delay={idx * 0.1} />
                    ))}
                  </div>
                </div>

                <button className="w-full py-3 font-medium text-brand-primary transition-colors hover:text-brand-secondary">
                  View All Resources →
                </button>
              </FuturisticCard>

              {/* Previous Year Papers */}
              <FuturisticCard className="rounded-2xl p-6" delay={0.4}>
                <SectionHeader
                  icon={Archive}
                  title="Previous Year Papers"
                  subtitle="Practice with past exam questions"
                  action="View All Papers"
                />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {questionPapers.map((paper, idx) => (
                    <motion.div
                      key={paper.id}
                      className="group relative cursor-pointer rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-5 transition-all hover:border-brand-primary/30"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="mb-3 flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-100 to-orange-200">
                          <FileText className="h-6 w-6 text-orange-600" />
                        </div>
                        <span className="rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-medium text-brand-primary">
                          {paper.year}
                        </span>
                      </div>

                      <h3 className="mb-1 font-semibold text-gray-800">{paper.title}</h3>
                      <p className="mb-3 text-sm text-gray-600">{paper.description}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{paper.pages}</span>
                        <motion.button className="text-brand-primary hover:text-brand-secondary" whileHover={{ scale: 1.1 }}>
                          <Download className="h-4 w-4" />
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </FuturisticCard>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Live Classes */}
              <FuturisticCard className="rounded-2xl p-6" delay={0.5} neonGlow={true}>
                <SectionHeader icon={Users} title="Live Classes" subtitle="Join ongoing sessions" action="View Schedule" />

                <div className="space-y-4">
                  {upcomingClasses.map((classItem, idx) => (
                    <motion.div
                      key={classItem.id}
                      className="relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-white p-4"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                          <Users className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-800">{classItem.topic}</h4>
                          <p className="mt-1 text-xs text-gray-600">{classItem.instructor}</p>
                          <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {classItem.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {classItem.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button className="mt-3 w-full rounded-lg bg-brand-primary py-2 text-sm font-medium text-white transition-all hover:bg-brand-secondary">
                        Join Now
                      </button>
                    </motion.div>
                  ))}
                </div>
              </FuturisticCard>

              {/* Performance Analytics */}
              <FuturisticCard className="rounded-2xl p-6" delay={0.6}>
                <SectionHeader icon={BarChart2} title="Your Progress" subtitle="This week's performance" action="View Details" />

                <div className="h-48">
                  <Line
                    data={weeklyPerformanceData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: {
                          backgroundColor: "rgba(0, 0, 0, 0.8)",
                          padding: 8,
                          cornerRadius: 8
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          max: 8,
                          ticks: { stepSize: 2 }
                        },
                        x: {
                          grid: { display: false }
                        }
                      }
                    }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-gradient-to-br from-green-50 to-green-100 p-3 text-center">
                    <p className="text-2xl font-bold text-green-700">28h</p>
                    <p className="text-xs text-green-600">Total this week</p>
                  </div>
                  <div className="rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 p-3 text-center">
                    <p className="text-2xl font-bold text-blue-700">4h</p>
                    <p className="text-xs text-blue-600">Daily average</p>
                  </div>
                </div>
              </FuturisticCard>

              {/* AI Recommendations */}
              <FuturisticCard className="rounded-2xl p-6" delay={0.7}>
                <SectionHeader icon={Sparkles} title="AI Insights" subtitle="Personalized recommendations" action="View All" />

                <div className="space-y-3">
                  <motion.div className="rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 p-4" whileHover={{ scale: 1.02 }}>
                    <div className="flex items-start gap-3">
                      <Brain className="mt-0.5 h-5 w-5 text-purple-600" />
                      <div>
                        <h4 className="text-sm font-medium text-gray-800">Focus on Geography</h4>
                        <p className="mt-1 text-xs text-gray-600">
                          Your performance in Geography needs improvement. Try the recommended modules.
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div className="rounded-xl bg-gradient-to-r from-green-50 to-green-100 p-4" whileHover={{ scale: 1.02 }}>
                    <div className="flex items-start gap-3">
                      <Target className="mt-0.5 h-5 w-5 text-green-600" />
                      <div>
                        <h4 className="text-sm font-medium text-gray-800">Great Progress!</h4>
                        <p className="mt-1 text-xs text-gray-600">You're 15% ahead of your study goals this month.</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </FuturisticCard>
            </div>
          </div>

          {/* Achievements Section */}
          <Achievements />

          {/* Floating Action Buttons */}
          <div className="fixed bottom-8 right-8 flex flex-col gap-3">
            <motion.button
              className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white shadow-xl"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate("/ai-chat-assistant")}
            >
              <MessageSquare className="h-6 w-6" />
            </motion.button>

            <motion.button
              className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-primary/20 bg-white text-brand-primary shadow-xl"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate("/resources")}
            >
              <Search className="h-6 w-6" />
            </motion.button>
          </div>

          {/* Reward Popup */}
          {showReward && <RewardPopup reward={showReward} onClose={() => setShowReward(null)} />}
        </div>
      </div>
    </DashboardLayout>
  );
}
