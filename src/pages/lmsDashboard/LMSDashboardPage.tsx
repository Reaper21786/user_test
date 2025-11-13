import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Target,
  Clock,
  Calendar,
  Brain,
  ChevronRight,
  Award,
  BarChart3,
  FileText,
  Video,
  Headphones,
  Users,
  Activity,
  Trophy,
  Star,
  TrendingUp,
  Bell,
  Filter,
  Search,
  Grid3x3,
  List,
  CheckCircle,
  AlertCircle,
  Timer,
  Zap,
  Map,
  Compass,
  Medal,
  Flame,
  BookMarked,
  Library,
  PenTool,
  Calculator,
  Globe,
  History,
  Briefcase,
  MessageSquare,
  PlayCircle,
  Download,
  ExternalLink,
  ChevronDown,
  Info,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Shield,
  Swords,
  Flag,
  Mountain,
  Crosshair,
  Moon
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
import { Line, Radar } from "react-chartjs-2";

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

// --- Types ---
type Course = {
  id: string;
  title: string;
  icon: React.ElementType;
  description: string;
  subjects: number;
  duration: string;
  students: string;
  features: string[];
  modules: Module[];
  schedule: Schedule;
};
type Module = {
  name: string;
  progress: number;
  totalTopics: number;
  completedTopics: number;
};
type Schedule = {
  totalDays: number;
  weeks: Week[];
};
type Week = {
  weekNumber: number;
  theme: string;
  days: Day[];
};
type Day = {
  dayNumber: number;
  topics: string;
  duration: string;
  isCompleted: boolean;
  isCurrent?: boolean;
};
type StudentInfo = {
  studentId: string;
  batchNumber: string;
  batchTiming: string;
  enrollmentDate: string;
  facultyAdvisor: string;
  studyGroup: string;
  attemptNumber: string;
  email?: string;
  phone?: string;
};

type QuickStat = {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ElementType;
};

type UPSCFeature = {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  action: string;
  stats: { value: string; label: string }[];
};

// --- Components ---
const CourseSelectionCard: React.FC<{
  course: Course;
  isSelected: boolean;
  onSelect: (course: Course) => void;
}> = ({ course, isSelected, onSelect }) => {
  const Icon = course.icon;
  return (
    <motion.div
      className={`relative cursor-pointer rounded-2xl border-2 p-6 transition-all ${
        isSelected
          ? "border-brand-primary bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10"
          : "border-gray-200 bg-white hover:border-brand-primary/30"
      }`}
      onClick={() => onSelect(course)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {isSelected && (
        <div className="absolute right-4 top-4">
          <CheckCircle className="h-6 w-6 text-brand-primary" />
        </div>
      )}
      <div className="flex items-start gap-4">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${
            isSelected ? "bg-gradient-to-br from-brand-primary to-brand-secondary text-white" : "bg-gray-100 text-gray-600"
          }`}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div className="flex-1">
          <h3 className="mb-1 text-lg font-semibold text-gray-800">{course.title}</h3>
          <p className="mb-3 text-sm text-gray-600">{course.description}</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              {course.subjects} subjects
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {course.students} students
            </span>
          </div>
          {course.features && (
            <div className="mt-3 flex flex-wrap gap-2">
              {course.features.map((feature, idx) => (
                <span key={idx} className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const StudyProgressCard: React.FC<{
  subject: string;
  progress: number;
  totalTopics: number;
  completedTopics: number;
  color: string;
}> = ({ subject, progress, totalTopics, completedTopics, color }) => (
  <motion.div
    className="rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-primary/30"
    whileHover={{ y: -2 }}
  >
    <div className="mb-4 flex items-center justify-between">
      <h4 className="font-semibold text-gray-800">{subject}</h4>
      <span className={`text-sm font-medium ${color}`}>{progress}%</span>
    </div>
    <div className="relative mb-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
      <motion.div
        className={`absolute left-0 top-0 h-full bg-gradient-to-r ${color.replace("text-", "from-")}-500 ${color.replace("text-", "to-")}-600`}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
    <div className="flex items-center justify-between text-xs text-gray-500">
      <span>{completedTopics} completed</span>
      <span>{totalTopics} total topics</span>
    </div>
  </motion.div>
);

const QuickStatsWidget: React.FC<{ stats: QuickStat[] }> = ({ stats }) => (
  <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
    {stats.map((stat, idx) => (
      <motion.div
        key={idx}
        className="rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4"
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
        <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
        <p className="mt-1 text-xs text-gray-600">{stat.label}</p>
      </motion.div>
    ))}
  </div>
);

const UPSCFeatureCard: React.FC<{ feature: UPSCFeature; delay?: number }> = ({ feature, delay = 0 }) => {
  const Icon = feature.icon;
  return (
    <motion.div
      className="group relative cursor-pointer rounded-xl border border-gray-200 bg-white p-6 transition-all hover:border-brand-primary/30"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 100 }}
      whileHover={{ y: -3 }}
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-gradient-to-br from-brand-primary/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="mb-2 font-semibold text-gray-800">{feature.title}</h3>
      <p className="mb-4 text-sm text-gray-600">{feature.description}</p>
      {feature.stats && (
        <div className="grid grid-cols-2 gap-3">
          {feature.stats.map((stat, idx) => (
            <div key={idx} className="rounded-lg bg-gray-50 p-2 text-center">
              <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              <p className="text-xs text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
      <motion.button
        className="mt-4 flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-brand-primary transition-colors hover:text-brand-secondary"
        whileHover={{ x: 5 }}
      >
        {feature.action}
        <ChevronRight className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
};

const CourseSchedule: React.FC<{
  schedule: Schedule;
  courseName: string;
  courseId: string;
}> = ({ schedule, courseName, courseId }) => {
  const [expandedWeek, setExpandedWeek] = useState<number>(0);
  const navigate = useNavigate();
  const handleDayClick = (dayNumber: number) => {
    navigate(`/course/${courseId}/day/${dayNumber}`);
  };
  return (
    <motion.div
      className="rounded-2xl border border-gray-200 bg-white p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Course Schedule - {courseName}</h2>
            <p className="text-sm text-gray-600">Day-wise content breakdown</p>
          </div>
        </div>
        <span className="text-sm text-gray-500">Total Duration: {schedule.totalDays} days</span>
      </div>
      <div className="space-y-4">
        {schedule.weeks.map((week, weekIdx) => (
          <motion.div
            key={weekIdx}
            className="overflow-hidden rounded-xl border border-gray-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: weekIdx * 0.1 }}
          >
            <button
              onClick={() => setExpandedWeek(expandedWeek === weekIdx ? -1 : weekIdx)}
              className="flex w-full items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 px-5 py-4 transition-colors hover:from-gray-100 hover:to-gray-200"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700">Week {week.weekNumber}</span>
                <span className="text-xs text-gray-500">({week.theme})</span>
              </div>
              <ChevronDown className={`h-5 w-5 text-gray-600 transition-transform ${expandedWeek === weekIdx ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {expandedWeek === weekIdx && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="space-y-3 p-5">
                    {week.days.map((day, dayIdx) => (
                      <div
                        key={dayIdx}
                        className="group flex cursor-pointer items-start gap-4 rounded-lg p-3 transition-colors hover:bg-gray-50"
                        onClick={() => handleDayClick(day.dayNumber)}
                      >
                        <div className="flex-shrink-0">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium ${
                              day.isCompleted
                                ? "bg-green-100 text-green-700"
                                : day.isCurrent
                                  ? "bg-brand-primary text-white"
                                  : "bg-gray-100 text-gray-600"
                            } transition-transform group-hover:scale-110`}
                          >
                            {day.dayNumber}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="mb-1 font-medium text-gray-800 transition-colors group-hover:text-brand-primary">
                            Day {day.dayNumber}
                          </h4>
                          <p className="text-sm text-gray-600">{day.topics}</p>
                          {day.isCurrent && (
                            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-brand-primary/10 px-2 py-1 text-xs text-brand-primary">
                              <Clock className="h-3 w-3" />
                              Today's Schedule
                            </span>
                          )}
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-gray-500">{day.duration}</span>
                          {day.isCompleted && <CheckCircle className="ml-auto mt-1 h-4 w-4 text-green-600" />}
                          <ChevronRight className="ml-auto mt-1 h-4 w-4 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100" />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const StudentDetailsCard: React.FC<{ studentInfo: StudentInfo }> = ({ studentInfo }) => (
  <motion.div
    className="rounded-2xl border border-gray-200 bg-white p-6"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 }}
  >
    <div className="mb-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">Student Details</h3>
      </div>
      <button className="text-sm font-medium text-brand-primary hover:text-brand-secondary">Edit Profile</button>
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Student ID</p>
        <p className="font-medium text-gray-800">{studentInfo.studentId}</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Batch Number</p>
        <p className="font-medium text-gray-800">{studentInfo.batchNumber}</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Batch Timing</p>
        <p className="font-medium text-gray-800">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs ${
              studentInfo.batchTiming === "Morning" ? "bg-orange-100 text-orange-700" : "bg-indigo-100 text-indigo-700"
            }`}
          >
            {studentInfo.batchTiming === "Morning" ? <Clock className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
            {studentInfo.batchTiming} Batch
          </span>
        </p>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Enrollment Date</p>
        <p className="font-medium text-gray-800">{studentInfo.enrollmentDate}</p>
      </div>
    </div>
    <div className="mt-4 grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 md:grid-cols-3">
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Faculty Advisor</p>
        <p className="font-medium text-gray-800">{studentInfo.facultyAdvisor}</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Study Group</p>
        <p className="font-medium text-gray-800">{studentInfo.studyGroup}</p>
      </div>
      <div className="space-y-1">
        <p className="text-xs text-gray-500">Attempt Number</p>
        <p className="font-medium text-gray-800">{studentInfo.attemptNumber}</p>
      </div>
    </div>
  </motion.div>
);

// --- Main Page ---
const LMSDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const userData = JSON.parse(localStorage.getItem("userData") || "{}");
  const studentInfo: StudentInfo = {
    studentId: userData.studentId || "UPSC2024001",
    batchNumber: "Batch-27",
    batchTiming: "Morning",
    enrollmentDate: "Jan 15, 2024",
    facultyAdvisor: "Dr. Rajesh Kumar",
    studyGroup: "Group A - Constitutional Law",
    attemptNumber: "1st Attempt",
    email: userData.email || "student@example.com",
    phone: userData.phone || "+91 9876543210"
  };
  const upscCourses: Course[] = [
    {
      id: "prelims",
      title: "UPSC Prelims",
      icon: Target,
      description: "Comprehensive preparation for UPSC Civil Services Preliminary Examination",
      subjects: 8,
      duration: "6 months",
      students: "12.5k",
      features: ["GS Paper I", "GS Paper II (CSAT)", "Current Affairs", "Mock Tests"],
      modules: [
        { name: "History", progress: 65, totalTopics: 45, completedTopics: 29 },
        { name: "Geography", progress: 78, totalTopics: 38, completedTopics: 30 },
        { name: "Polity", progress: 45, totalTopics: 42, completedTopics: 19 },
        { name: "Economy", progress: 32, totalTopics: 35, completedTopics: 11 },
        { name: "Science & Tech", progress: 58, totalTopics: 30, completedTopics: 17 },
        { name: "Environment", progress: 70, totalTopics: 25, completedTopics: 18 },
        { name: "Current Affairs", progress: 85, totalTopics: 60, completedTopics: 51 },
        { name: "CSAT", progress: 40, totalTopics: 40, completedTopics: 16 }
      ],
      schedule: {
        totalDays: 180,
        weeks: [
          {
            weekNumber: 1,
            theme: "Foundation & Ancient History",
            days: [
              { dayNumber: 1, topics: "Course Introduction & Study Strategy", duration: "3 hours", isCompleted: true },
              { dayNumber: 2, topics: "Ancient India - Indus Valley Civilization", duration: "4 hours", isCompleted: true },
              { dayNumber: 3, topics: "Vedic Period & Early Kingdoms", duration: "4 hours", isCompleted: true },
              { dayNumber: 4, topics: "Mauryan Empire & Post-Mauryan Period", duration: "4 hours", isCompleted: true },
              { dayNumber: 5, topics: "Gupta Period & Regional Kingdoms", duration: "4 hours", isCompleted: false, isCurrent: true },
              { dayNumber: 6, topics: "Revision & Mock Test", duration: "5 hours", isCompleted: false },
              { dayNumber: 7, topics: "Weekly Assessment & Doubt Clearing", duration: "3 hours", isCompleted: false }
            ]
          },
          {
            weekNumber: 2,
            theme: "Medieval History & Geography Basics",
            days: [
              { dayNumber: 8, topics: "Delhi Sultanate & Regional Kingdoms", duration: "4 hours", isCompleted: false },
              { dayNumber: 9, topics: "Mughal Empire - Rise and Consolidation", duration: "4 hours", isCompleted: false },
              { dayNumber: 10, topics: "Physical Geography - Earth & Universe", duration: "4 hours", isCompleted: false },
              { dayNumber: 11, topics: "Climatology & Weather Systems", duration: "4 hours", isCompleted: false },
              { dayNumber: 12, topics: "Indian Monsoon System", duration: "4 hours", isCompleted: false },
              { dayNumber: 13, topics: "Revision & Practice Questions", duration: "5 hours", isCompleted: false },
              { dayNumber: 14, topics: "Weekly Test & Analysis", duration: "3 hours", isCompleted: false }
            ]
          },
          {
            weekNumber: 3,
            theme: "Modern History & Indian Geography",
            days: [
              { dayNumber: 15, topics: "British Rule - Company Era", duration: "4 hours", isCompleted: false },
              { dayNumber: 16, topics: "Crown Rule & Administrative Changes", duration: "4 hours", isCompleted: false },
              { dayNumber: 17, topics: "Indian Physical Geography - Mountains & Rivers", duration: "4 hours", isCompleted: false },
              { dayNumber: 18, topics: "Indian Climate & Natural Resources", duration: "4 hours", isCompleted: false },
              { dayNumber: 19, topics: "Agriculture & Irrigation in India", duration: "4 hours", isCompleted: false },
              { dayNumber: 20, topics: "Comprehensive Revision", duration: "5 hours", isCompleted: false },
              { dayNumber: 21, topics: "Mock Test & Performance Analysis", duration: "3 hours", isCompleted: false }
            ]
          },
          {
            weekNumber: 4,
            theme: "Polity Foundation & Constitution",
            days: [
              { dayNumber: 22, topics: "Historical Background of Constitution", duration: "4 hours", isCompleted: false },
              { dayNumber: 23, topics: "Preamble & Features of Constitution", duration: "4 hours", isCompleted: false },
              { dayNumber: 24, topics: "Fundamental Rights & DPSP", duration: "4 hours", isCompleted: false },
              { dayNumber: 25, topics: "Fundamental Duties & Amendments", duration: "4 hours", isCompleted: false },
              { dayNumber: 26, topics: "Union Executive - President & PM", duration: "4 hours", isCompleted: false },
              { dayNumber: 27, topics: "Practice Session & Case Studies", duration: "5 hours", isCompleted: false },
              { dayNumber: 28, topics: "Monthly Assessment", duration: "3 hours", isCompleted: false }
            ]
          }
        ]
      }
    }
  ];
  const quickStats: QuickStat[] = [
    { label: "Study Streak", value: "15 days", change: "+3", trend: "up", icon: Flame },
    { label: "Tests Taken", value: "24", change: "+5", trend: "up", icon: FileText },
    { label: "Avg Score", value: "78%", change: "+8%", trend: "up", icon: Trophy },
    { label: "Rank", value: "#234", change: "+12", trend: "up", icon: Medal }
  ];
  const upscFeatures: UPSCFeature[] = [
    {
      title: "Daily Current Affairs",
      description: "Stay updated with daily news analysis and monthly compilations",
      icon: Globe,
      color: "from-blue-500 to-blue-600",
      action: "Read Today's News",
      stats: [
        { value: "365+", label: "Daily Updates" },
        { value: "12", label: "Monthly Magazines" }
      ]
    },
    {
      title: "Previous Year Papers",
      description: "Access 10+ years of solved UPSC papers with detailed explanations",
      icon: History,
      color: "from-purple-500 to-purple-600",
      action: "Practice Papers",
      stats: [
        { value: "150+", label: "Papers" },
        { value: "15k+", label: "Questions" }
      ]
    },
    {
      title: "Mock Test Series",
      description: "Attempt full-length mock tests in real exam conditions",
      icon: Timer,
      color: "from-green-500 to-green-600",
      action: "Start Mock Test",
      stats: [
        { value: "50+", label: "Full Tests" },
        { value: "200+", label: "Sectional Tests" }
      ]
    },
    {
      title: "Answer Writing Practice",
      description: "Improve your mains answer writing with expert evaluation",
      icon: PenTool,
      color: "from-orange-500 to-orange-600",
      action: "Write Answers",
      stats: [
        { value: "500+", label: "Questions" },
        { value: "Expert", label: "Evaluation" }
      ]
    },
    {
      title: "NCERT Resources",
      description: "Complete NCERT books and summaries from Class 6-12",
      icon: BookMarked,
      color: "from-red-500 to-red-600",
      action: "Access NCERTs",
      stats: [
        { value: "100+", label: "Books" },
        { value: "Quick", label: "Summaries" }
      ]
    },
    {
      title: "Topper's Strategy",
      description: "Learn from toppers' strategies, notes, and interviews",
      icon: Trophy,
      color: "from-indigo-500 to-indigo-600",
      action: "View Strategies",
      stats: [
        { value: "50+", label: "Toppers" },
        { value: "200+", label: "Resources" }
      ]
    }
  ];
  const performanceData = {
    labels: ["History", "Geography", "Polity", "Economy", "Science", "Environment"],
    datasets: [
      {
        label: "Your Score",
        data: [75, 82, 68, 72, 78, 85],
        backgroundColor: "rgba(9, 77, 136, 0.2)",
        borderColor: "rgb(9, 77, 136)",
        pointBackgroundColor: "rgb(9, 77, 136)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(9, 77, 136)"
      },
      {
        label: "Average Score",
        data: [70, 75, 72, 68, 73, 78],
        backgroundColor: "rgba(16, 172, 139, 0.2)",
        borderColor: "rgb(16, 172, 139)",
        pointBackgroundColor: "rgb(16, 172, 139)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgb(16, 172, 139)"
      }
    ]
  };
  const studyTimeData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Study Hours",
        data: [4, 5, 3, 6, 5, 7, 4],
        borderColor: "rgb(9, 77, 136)",
        backgroundColor: "rgba(9, 77, 136, 0.1)",
        tension: 0.4,
        fill: true
      }
    ]
  };
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent p-8 text-white"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute right-0 top-0 h-96 w-96 -translate-y-48 translate-x-48 transform rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-32 translate-y-32 transform rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10">
            <h1 className="mb-2 text-3xl font-bold">Welcome to UPSC Learning Hub, {userData.name || "Aspirant"}! 🎯</h1>
            <p className="mb-6 text-white/90">Your personalized dashboard for cracking the Civil Services Examination</p>
          </div>
        </motion.div>
        {/* Student Details Section */}
        <StudentDetailsCard studentInfo={studentInfo} />
        {/* Course Selection */}
        {!selectedCourse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Choose Your Course</h2>
                <p className="mt-1 text-gray-600">Select your primary preparation focus</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {upscCourses.map((course) => (
                <CourseSelectionCard
                  key={course.id}
                  course={course}
                  isSelected={selectedCourse?.id === course.id}
                  onSelect={setSelectedCourse}
                />
              ))}
            </div>
            {selectedCourse && (
              <motion.button
                className="mt-6 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary px-6 py-3 font-medium text-white transition-all hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {}}
              >
                Continue with {selectedCourse.title}
              </motion.button>
            )}
          </motion.div>
        )}
        {/* Main Dashboard Content (shown after course selection) */}
        {selectedCourse && (
          <>
            {/* Quick Stats */}
            <QuickStatsWidget stats={quickStats} />
            {/* Course Schedule */}
            <CourseSchedule schedule={selectedCourse.schedule} courseName={selectedCourse.title} courseId={selectedCourse.id} />
            {/* Study Progress */}
            <motion.div
              className="rounded-2xl border border-gray-200 bg-white p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
                    <BookOpen className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">Your Progress - {selectedCourse.title}</h2>
                    <p className="text-sm text-gray-600">Track your subject-wise preparation</p>
                  </div>
                </div>
                <button
                  className="text-sm font-medium text-brand-primary hover:text-brand-secondary"
                  onClick={() => setSelectedCourse(null)}
                >
                  Change Course
                </button>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {selectedCourse.modules.map((module, idx) => (
                  <StudyProgressCard
                    key={idx}
                    subject={module.name}
                    progress={module.progress}
                    totalTopics={module.totalTopics}
                    completedTopics={module.completedTopics}
                    color={`text-${["blue", "green", "purple", "orange", "red", "indigo"][idx % 6]}`}
                  />
                ))}
              </div>
            </motion.div>
            {/* UPSC Features Grid */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-800">UPSC Preparation Tools</h2>
                  <p className="text-sm text-gray-600">Everything you need to crack the exam</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {upscFeatures.map((feature, idx) => (
                  <UPSCFeatureCard key={idx} feature={feature} delay={idx * 0.1} />
                ))}
              </div>
            </div>
            {/* Performance Analytics */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <motion.div
                className="rounded-2xl border border-gray-200 bg-white p-6"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <BarChart3 className="h-5 w-5 text-brand-primary" />
                  Subject Performance
                </h3>
                <div className="h-64">
                  <Radar
                    data={performanceData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          position: "bottom" as const
                        }
                      },
                      scales: {
                        r: {
                          beginAtZero: true,
                          max: 100
                        }
                      }
                    }}
                  />
                </div>
              </motion.div>
              <motion.div
                className="rounded-2xl border border-gray-200 bg-white p-6"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <Clock className="h-5 w-5 text-brand-primary" />
                  Study Time This Week
                </h3>
                <div className="h-64">
                  <Line
                    data={studyTimeData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          display: false
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          max: 8
                        }
                      }
                    }}
                  />
                </div>
              </motion.div>
            </div>
            {/* Quick Actions */}
            <motion.div
              className="rounded-2xl bg-gradient-to-r from-gray-50 to-gray-100 p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="mb-4 text-lg font-semibold text-gray-800">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {[
                  { icon: PlayCircle, label: "Resume Learning", color: "from-blue-500 to-blue-600", route: "#" },
                  { icon: FileText, label: "Take Mock Test", color: "from-green-500 to-green-600", route: "/test" },
                  { icon: MessageSquare, label: "AI Assistant", color: "from-purple-500 to-purple-600", route: "/ai-chat-assistant" },
                  { icon: Calendar, label: "Study Planner", color: "from-orange-500 to-orange-600", route: "/calendar" }
                ].map((action, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => navigate(action.route)}
                    className="group rounded-xl bg-white p-4 transition-all hover:shadow-md"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div
                      className={`h-12 w-12 rounded-lg bg-gradient-to-br ${action.color} mx-auto mb-3 flex items-center justify-center text-white transition-transform group-hover:scale-110`}
                    >
                      <action.icon className="h-6 w-6" />
                    </div>
                    <p className="text-sm font-medium text-gray-800">{action.label}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default LMSDashboardPage;
