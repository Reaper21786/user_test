import { DashboardLayout } from "@/layouts/DashboardLayout";
import {
  useGetExamAnalyticsQuery,
  useGetStudentAccuracyHeatmapQuery,
  useGetStudentLiveExamPerformanceQuery,
  useGetStudentPerformanceLineChartQuery,
  useGetStudentPerformanceQuery,
  useGetStudentSubjectPerformanceQuery,
  useGetStudentTestDurationVsMarksQuery,
  useGetStudentTopicDetailsQuery
} from "@/redux/apiService/analyticsApisService";
import { useExamAnalysisQuery, useExamGraphsMutation } from "@/redux/apiService/examApisService";
import { useProfileGetQuery } from "@/redux/apiService/userProfileApisService";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip
} from "chart.js";
import { AnimatePresence, motion } from "framer-motion";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bookmark,
  BookOpen,
  Brain,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Download,
  FileText,
  Gauge,
  HelpCircle,
  Lightbulb,
  Medal,
  RefreshCcw,
  Search,
  Shield,
  Sparkles,
  Star,
  Target,
  Timer,
  TrendingUp,
  Trophy,
  Users,
  X,
  Zap
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
// Recharts imports removed - now using Chart.js

// Register ChartJS components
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

// Custom Chart Components
const LineChart = ({ data, options, className = "" }: { data: any; options: any; className?: string }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        // Create new chart with attractive styling
        chartInstance.current = new ChartJS(ctx, {
          type: "line",
          data: {
            ...data,
            datasets: data.datasets.map((dataset: any) => ({
              ...dataset,
              borderWidth: 3,
              pointRadius: 6,
              pointHoverRadius: 8,
              pointBorderWidth: 2,
              pointBorderColor: "#ffffff",
              pointBackgroundColor: dataset.borderColor || "#1976d2",
              pointHoverBackgroundColor: dataset.borderColor || "#1976d2",
              pointHoverBorderColor: "#ffffff",
              tension: 0.4,
              fill: dataset.fill !== false,
              backgroundColor: dataset.backgroundColor || `${dataset.borderColor || "#1976d2"}20`
            }))
          },
          options: {
            ...options,
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              intersect: false,
              mode: "index"
            },
            plugins: {
              ...options.plugins,
              tooltip: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                titleColor: "#ffffff",
                bodyColor: "#ffffff",
                borderColor: "#ffffff",
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                padding: 12
              }
            },
            scales: {
              ...options.scales,
              x: {
                ...options.scales?.x,
                grid: {
                  display: true,
                  color: "#f1f5f9",
                  drawBorder: false
                },
                ticks: {
                  color: "#64748b",
                  font: {
                    size: 12,
                    weight: "500"
                  }
                }
              },
              y: {
                ...options.scales?.y,
                grid: {
                  display: true,
                  color: "#f1f5f9",
                  drawBorder: false
                },
                ticks: {
                  color: "#64748b",
                  font: {
                    size: 12,
                    weight: "500"
                  }
                }
              }
            },
            elements: {
              line: {
                borderJoinStyle: "round",
                borderCapStyle: "round"
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, options]);

  return <canvas ref={chartRef} className={className} />;
};

const BarChart = ({ data, options, className = "" }: { data: any; options: any; className?: string }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        // Create new chart with attractive styling
        chartInstance.current = new ChartJS(ctx, {
          type: "bar",
          data: {
            ...data,
            datasets: data.datasets.map((dataset: any) => ({
              ...dataset,
              backgroundColor: dataset.backgroundColor || "#3b82f6",
              borderColor: dataset.borderColor || "#2563eb",
              borderWidth: 2,
              borderRadius: 8,
              borderSkipped: false,
              hoverBackgroundColor: dataset.hoverBackgroundColor || "#2563eb",
              hoverBorderColor: dataset.hoverBorderColor || "#1d4ed8",
              hoverBorderWidth: 3
            }))
          },
          options: {
            ...options,
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              intersect: false,
              mode: "index"
            },
            plugins: {
              ...options.plugins,
              tooltip: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                titleColor: "#ffffff",
                bodyColor: "#ffffff",
                borderColor: "#ffffff",
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                padding: 12
              }
            },
            scales: {
              ...options.scales,
              x: {
                ...options.scales?.x,
                grid: {
                  display: false,
                  drawBorder: false
                },
                ticks: {
                  color: "#64748b",
                  font: {
                    size: 12,
                    weight: "500"
                  }
                }
              },
              y: {
                ...options.scales?.y,
                grid: {
                  display: true,
                  color: "#f1f5f9",
                  drawBorder: false
                },
                ticks: {
                  color: "#64748b",
                  font: {
                    size: 12,
                    weight: "500"
                  }
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, options]);

  return <canvas ref={chartRef} className={className} />;
};

const PieChart = ({ data, options, className = "" }: { data: any; options: any; className?: string }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        // Create new chart with attractive styling
        chartInstance.current = new ChartJS(ctx, {
          type: "pie",
          data: {
            ...data,
            datasets: data.datasets.map((dataset: any) => ({
              ...dataset,
              backgroundColor: dataset.backgroundColor || ["#10b981", "#f59e0b", "#ef4444", "#6b7280"],
              borderColor: "#ffffff",
              borderWidth: 3,
              hoverBorderWidth: 4,
              hoverBorderColor: "#ffffff",
              hoverOffset: 8
            }))
          },
          options: {
            ...options,
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              intersect: false
            },
            plugins: {
              ...options.plugins,
              tooltip: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                titleColor: "#ffffff",
                bodyColor: "#ffffff",
                borderColor: "#ffffff",
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                padding: 12
              },
              legend: {
                ...options.plugins?.legend,
                position: "bottom",
                labels: {
                  padding: 20,
                  usePointStyle: true,
                  pointStyle: "circle",
                  font: {
                    size: 12,
                    weight: "500"
                  },
                  color: "#374151"
                }
              }
            },
            elements: {
              arc: {
                borderJoinStyle: "round"
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, options]);

  return <canvas ref={chartRef} className={className} />;
};

const RadarChart = ({ data, options, className = "" }: { data: any; options: any; className?: string }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext("2d");
      if (ctx) {
        // Destroy existing chart
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }

        // Create new chart with attractive styling
        chartInstance.current = new ChartJS(ctx, {
          type: "radar",
          data: {
            ...data,
            datasets: data.datasets.map((dataset: any) => ({
              ...dataset,
              borderWidth: 3,
              pointRadius: 6,
              pointHoverRadius: 8,
              pointBorderWidth: 2,
              pointBorderColor: "#ffffff",
              pointBackgroundColor: dataset.borderColor || "#1976d2",
              pointHoverBackgroundColor: dataset.borderColor || "#1976d2",
              pointHoverBorderColor: "#ffffff",
              backgroundColor: dataset.backgroundColor || `${dataset.borderColor || "#1976d2"}20`
            }))
          },
          options: {
            ...options,
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
              intersect: false,
              mode: "index"
            },
            plugins: {
              ...options.plugins,
              tooltip: {
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                titleColor: "#ffffff",
                bodyColor: "#ffffff",
                borderColor: "#ffffff",
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                padding: 12
              },
              legend: {
                ...options.plugins?.legend,
                position: "top",
                labels: {
                  padding: 20,
                  usePointStyle: true,
                  pointStyle: "circle",
                  font: {
                    size: 12,
                    weight: "500"
                  },
                  color: "#374151"
                }
              }
            },
            scales: {
              r: {
                beginAtZero: true,
                grid: {
                  color: "#f1f5f9"
                },
                ticks: {
                  color: "#64748b",
                  font: {
                    size: 11,
                    weight: "500"
                  },
                  backdropColor: "rgba(255, 255, 255, 0.8)"
                },
                pointLabels: {
                  color: "#374151",
                  font: {
                    size: 12,
                    weight: "500"
                  }
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data, options]);

  return <canvas ref={chartRef} className={className} />;
};

interface ReviewQuestion {
  question: string;
  options: string[];
  selectedAnswer?: number;
  correctAnswer?: number;
  explanation?: string;
  difficulty?: string;
  topic?: string;
  isMarked?: boolean;
  timeSpent?: number;
}

function QuestionReview({ filteredQuestions }: { filteredQuestions: ReviewQuestion[] }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all");
  const [showOnlyWrong, setShowOnlyWrong] = useState(false);
  const [showOnlyMarked, setShowOnlyMarked] = useState(false);

  // Get unique topics
  const topics = Array.from(new Set(filteredQuestions.map((q) => q.topic).filter(Boolean)));

  // Filtered questions
  const filtered = filteredQuestions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(search.toLowerCase()) || q.topic?.toLowerCase().includes(search.toLowerCase());
    const matchesTopic = selectedTopic === "all" || q.topic === selectedTopic;
    const matchesWrong = !showOnlyWrong || q.selectedAnswer !== q.correctAnswer;
    const matchesMarked = !showOnlyMarked || q.isMarked;
    return matchesSearch && matchesTopic && matchesWrong && matchesMarked;
  });

  // Clamp currentQuestion if filtered length changes
  useEffect(() => {
    if (currentQuestion >= filtered.length) setCurrentQuestion(0);
  }, [filtered.length]);

  const q = filtered[currentQuestion];

  return (
    <div className="mt-8 rounded-xl bg-white shadow-sm">
      {/* Filters */}
      <div className="flex flex-col items-center justify-between gap-4 border-b border-gray-200 p-6 md:flex-row">
        <div className="w-full flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2 pl-10 pr-4 focus:border-transparent focus:ring-2 focus:ring-brand-primary"
            />
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-2 focus:border-transparent focus:ring-2 focus:ring-brand-primary"
          >
            <option value="all">All Topics</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowOnlyWrong(!showOnlyWrong)}
            className={`rounded-lg px-4 py-2 transition-colors ${
              showOnlyWrong ? "border border-red-300 bg-red-100 text-red-700" : "border border-gray-200 bg-gray-100 text-gray-700"
            }`}
          >
            Wrong Only
          </button>
          {/* <button
            onClick={() => setShowOnlyMarked(!showOnlyMarked)}
            className={`px-4 py-2 rounded-lg transition-colors ${showOnlyMarked
              ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
              : 'bg-gray-100 text-gray-700 border border-gray-200'
              }`}
          >
            Marked Only
          </button> */}
        </div>
      </div>

      {/* Question Navigation */}
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Question {filtered.length > 0 ? currentQuestion + 1 : 0} of {filtered.length}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
              disabled={currentQuestion === 0}
              className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentQuestion(Math.min(filtered.length - 1, currentQuestion + 1))}
              disabled={currentQuestion === filtered.length - 1}
              className="rounded-lg bg-gray-100 p-2 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Question Content */}
        {q ? (
          <div className="space-y-6">
            {/* Question Header */}
            <div className="mb-2 flex items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-sm font-medium ${
                  q.selectedAnswer === q.correctAnswer
                    ? "bg-green-100 text-green-700"
                    : q.selectedAnswer === null || q.selectedAnswer === undefined
                      ? "bg-gray-100 text-gray-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {q.selectedAnswer === q.correctAnswer
                  ? "Correct"
                  : q.selectedAnswer === null || q.selectedAnswer === undefined
                    ? "Unanswered"
                    : "Incorrect"}
              </span>
              {q.topic && <span className="text-sm text-gray-600">{q.topic}</span>}
              {q.difficulty && (
                <span
                  className={`rounded px-2 py-1 text-sm ${
                    q.difficulty === "easy"
                      ? "bg-green-100 text-green-700"
                      : q.difficulty === "medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                  }`}
                >
                  {q.difficulty}
                </span>
              )}
              {q.isMarked && <Bookmark className="h-4 w-4 text-yellow-500" />}
            </div>

            {/* Question */}
            <div>
              <h4 className="mb-4 text-lg font-medium text-gray-900">{q.question}</h4>
              {/* Options */}
              <div className="space-y-3">
                {q.options.map((option, index) => {
                  const isSelected = q.selectedAnswer === index;
                  const isCorrect = q.correctAnswer === index;
                  const isUnanswered = q.selectedAnswer === null || q.selectedAnswer === undefined;

                  console.log("🚀 ~ QuestionReview ~ isSelected:", q);

                  return (
                    <div
                      key={index}
                      className={`relative flex items-center rounded-lg border-2 px-4 py-3 transition-all ${
                        isCorrect
                          ? "border-green-500 bg-green-50"
                          : isSelected && !isCorrect
                            ? "border-red-500 bg-red-50"
                            : isUnanswered && isCorrect
                              ? "border-green-500 bg-green-50"
                              : "border-gray-200 bg-white"
                      } ${isCorrect ? "font-semibold" : ""} `}
                    >
                      <div
                        className={`mr-4 flex h-8 w-8 items-center justify-center rounded-full text-base font-bold ${
                          isCorrect
                            ? "bg-green-100 text-green-700"
                            : isSelected && !isCorrect
                              ? "bg-red-100 text-red-700"
                              : isUnanswered && isCorrect
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-500"
                        } `}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                      <span
                        className={`flex-1 text-base ${
                          isCorrect
                            ? "text-green-700"
                            : isSelected && !isCorrect
                              ? "text-red-700"
                              : isUnanswered && isCorrect
                                ? "text-green-700"
                                : "text-gray-700"
                        }`}
                      >
                        {option}
                      </span>
                      {!isUnanswered && isCorrect && (
                        <span className="absolute right-4 top-[10px] -translate-y-1/2 text-xs font-semibold text-green-700">
                          Correct Answer
                        </span>
                      )}
                      {isSelected && !isCorrect && (
                        <span className="absolute right-4 top-[10px] -translate-y-1/2 text-xs font-semibold text-red-600">Your Answer</span>
                      )}
                      {isUnanswered && isCorrect && (
                        <span className="absolute right-4 top-[10px] -translate-y-1/2 text-xs font-semibold text-green-700">
                          Correct Answer (Not Selected)
                        </span>
                      )}
                      {/* {isCorrect && <CheckCircle className="ml-2 h-5 w-5 text-green-500" />}
                      {isSelected && !isCorrect && <XCircle className="ml-2 h-5 w-5 text-red-500" />}
                      {isUnanswered && isCorrect && <CheckCircle className="ml-2 h-5 w-5 text-green-500" />} */}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Explanation */}
            {q.explanation && (
              <div className="mt-4 rounded-lg bg-blue-50 p-6">
                <h5 className="mb-2 flex items-center gap-2 font-medium text-blue-900">
                  <BookOpen className="h-4 w-4" />
                  Explanation
                </h5>
                <p className="text-blue-800">{q.explanation}</p>
              </div>
            )}

            {/* Time Spent */}
            {q.timeSpent && (
              <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                Time spent: {q.timeSpent} seconds
              </div>
            )}
          </div>
        ) : (
          <div className="py-12 text-center text-gray-500">No questions found matching your criteria.</div>
        )}
      </div>
    </div>
  );
}

export function ExamViewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const mcqPath = location.pathname.includes("mcq-exam");

  const { examId } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  const { data: examAnalysis, isLoading } = useExamAnalysisQuery({
    examId: examId as string,
    page: currentPage,
    limit
  });

  const [selectedAnswer, setSelectedAnswer] = useState<{
    question: string;
    answer: string;
    options?: string[];
    correctAnswer?: string;
  }>();
  const [showAnswerModal, setShowAnswerModal] = useState(false);
  const [showAiAnalyticsModal, setShowAiAnalyticsModal] = useState(false);
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    relevancy: true,
    approach: true
  });
  const [selectedAnalysisTab, setSelectedAnalysisTab] = useState<"overview" | "detailed" | "analytics">("detailed");
  const [showQuickStats, setShowQuickStats] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("");
  const [performanceFilter, setPerformanceFilter] = useState(""); // Separate filter for performance trends
  const [timeFilter, setTimeFilter] = useState(""); // Separate filter for time per topic
  const [showLegend, setShowLegend] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const { data: userData } = useProfileGetQuery({});
  const [examGraphs] = useExamGraphsMutation();
  const [examGraphsData, setExamGraphsData] = useState<any>(null);
  const [topicAnalysis, setTopicAnalysis] = useState<any>(null);
  const [showLoading, setShowLoading] = useState(true);
  const [liveExamTrends, setLiveExamTrends] = useState<any>(null);
  const [passLikelihood, setPassLikelihood] = useState<any>(null);

  // Memoized fetch function to prevent unnecessary API calls
  const [lastFetchParams, setLastFetchParams] = useState<{
    examId?: string;
    liveExamId?: string;
    performanceFilter?: string;
    timeFilter?: string;
  }>({});

  // Fetch exam analytics data with examId
  const {
    data: examAnalyticsData,
    isLoading: isExamAnalyticsLoading,
    error: examAnalyticsError
  } = useGetExamAnalyticsQuery({ liveExamId: examId as string }, { skip: !examId });
  // Fetch student performance data with examId
  const {
    data: studentPerformanceData,
    isLoading: isPerformanceLoading,
    error: performanceError
  } = useGetStudentPerformanceQuery({ liveExamId: examId as string }, { skip: !examId });
  // Fetch student performance line chart data with examId
  const { data: performanceLineChartData } = useGetStudentPerformanceLineChartQuery({ liveExamId: examId as string }, { skip: !examId });

  // Fetch additional analytics data
  const { data: subjectPerformanceData, isLoading: isSubjectPerformanceLoading } = useGetStudentSubjectPerformanceQuery(
    { liveExamId: examId as string },
    { skip: !examId }
  );

  const { data: durationVsMarksData, isLoading: isDurationVsMarksLoading } = useGetStudentTestDurationVsMarksQuery(
    { liveExamId: examId as string },
    { skip: !examId }
  );

  const { data: topicDetailsData, isLoading: isTopicDetailsLoading } = useGetStudentTopicDetailsQuery(
    { liveExamId: examId as string },
    { skip: !examId }
  );

  const { data: accuracyHeatmapData, isLoading: isAccuracyHeatmapLoading } = useGetStudentAccuracyHeatmapQuery(
    { liveExamId: examId as string },
    { skip: !examId }
  );

  const { data: liveExamPerformanceData, isLoading: isLiveExamPerformanceLoading } = useGetStudentLiveExamPerformanceQuery(
    { liveExamId: examId as string },
    { skip: !examId }
  );

  // Extract performance data from API response with null safety
  const performanceData = studentPerformanceData || null;

  // Safe number parsing utility function
  const safeParseFloat = (value: any, fallback: number = 0): number => {
    if (value === null || value === undefined || value === "" || isNaN(value)) {
      return fallback;
    }
    const parsed = parseFloat(value);
    return isNaN(parsed) ? fallback : parsed;
  };

  // Safe integer parsing utility function
  const safeParseInt = (value: any, fallback: number = 0): number => {
    if (value === null || value === undefined || value === "" || isNaN(value)) {
      return fallback;
    }
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? fallback : parsed;
  };

  // Safe string extraction utility function
  const safeGetString = (value: any, fallback: string = "--"): string => {
    return value !== null && value !== undefined && value !== "" ? String(value) : fallback;
  };

  // Safe division utility function
  const safeDivision = (numerator: any, denominator: any, fallback: number = 0): number => {
    const num = safeParseFloat(numerator);
    const den = safeParseFloat(denominator);
    if (den === 0) return fallback;
    const result = num / den;
    return isNaN(result) || !isFinite(result) ? fallback : result;
  };

  // Safe percentage calculation
  const safePercentage = (correct: any, total: any, fallback: number = 0): number => {
    const result = safeDivision(correct, total) * 100;
    return isNaN(result) || !isFinite(result) ? fallback : Math.round(result * 100) / 100;
  };

  useEffect(() => {
    async function fetchAnalytics() {
      if (userData?.examTarget?.id && examId) {
        // Check if we already fetched with the same parameters
        const currentParams = {
          examId: userData.examTarget.id,
          liveExamId: examId,
          performanceFilter,
          timeFilter
        };

        const paramsChanged = JSON.stringify(currentParams) !== JSON.stringify(lastFetchParams);

        if (paramsChanged) {
          setShowLoading(true);
          try {
            const res = await examGraphs({ examId: userData.examTarget.id, liveExamId: examId });
            setExamGraphsData(res?.data);
            setTopicAnalysis(res?.data?.topicAnalysis);
            setLiveExamTrends(res?.data?.liveExamTrends);
            setPassLikelihood(res?.data?.passLikelyhoodData);
            setLastFetchParams(currentParams);
          } catch (error) {
            // handle error
          } finally {
            setShowLoading(false);
          }
        }
      }
    }
    fetchAnalytics();
  }, [userData?.examTarget?.id, examId, performanceFilter, timeFilter, lastFetchParams]);

  const handleViewAnswers = (questionId: string) => {
    if (mcqPath) {
      navigate(`/mcq-exam/${examId}/question/${questionId}`);
    } else {
      navigate(`/discriptive-exam/${examId}/question/${questionId}`);
    }
  };

  const formatAnswer = (answer: string) => {
    // Split the answer into sections based on double newlines
    const sections = answer.split("\n\n");

    return sections.map((section, index) => {
      // Check if the section is a main heading (like "Advantages", "Challenges", "Conclusion")
      if (section.trim().match(/^[A-Z][a-zA-Z\s]+$/)) {
        return (
          <h2 key={index} className="mb-4 mt-6 text-xl font-bold text-gray-900">
            {section.trim()}
          </h2>
        );
      }

      // Check if the section is a subheading (ends with :)
      if (section.trim().endsWith(":")) {
        return (
          <h3 key={index} className="mb-3 text-lg font-semibold text-gray-800">
            {section.trim()}
          </h3>
        );
      }

      // Check if the section contains bullet points
      if (section.includes("•")) {
        const items = section.split("\n");
        return (
          <div key={index} className="mb-4">
            {items.map((item, i) => {
              if (item.trim().startsWith("•")) {
                return (
                  <div key={i} className="mb-2 flex">
                    <span className="mr-2 text-gray-600">•</span>
                    <span className="text-gray-700">{item.replace(/^[•\s]+/, "").trim()}</span>
                  </div>
                );
              }
              return null;
            })}
          </div>
        );
      }

      // Check if the section contains numbered points (1., 2., etc.)
      if (section.match(/^\d+\./)) {
        const items = section.split("\n");
        return (
          <div key={index} className="mb-4">
            {items.map((item, i) => {
              // Match patterns like "1.", "2.", etc. followed by content
              const match = item.trim().match(/^(\d+)\.\s*(.*)/);
              if (match) {
                const [, number, content] = match;
                return (
                  <div key={i} className="mb-2 flex items-start">
                    <span className="mr-2 mt-1 font-semibold text-gray-600">{number}.</span>
                    <span className="text-gray-700">{content.trim()}</span>
                  </div>
                );
              }
              return null;
            })}
          </div>
        );
      }

      // Regular paragraph
      return (
        <p key={index} className="mb-4 leading-relaxed text-gray-700">
          {section.trim()}
        </p>
      );
    });
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const isSectionExpanded = (section: string) => expandedSections[section];

  // Compute time distribution from actual question data
  const computeTimeDistribution = () => {
    if (!reviewQuestions || reviewQuestions.length === 0) {
      return [0, 0, 0, 0, 0];
    }

    const distribution = [0, 0, 0, 0, 0]; // [0-30s, 31-60s, 61-90s, 91-120s, >120s]

    reviewQuestions.forEach((question) => {
      const timeSpent = question.timeSpent || 0;
      if (timeSpent <= 30) {
        distribution[0]++;
      } else if (timeSpent <= 60) {
        distribution[1]++;
      } else if (timeSpent <= 90) {
        distribution[2]++;
      } else if (timeSpent <= 120) {
        distribution[3]++;
      } else {
        distribution[4]++;
      }
    });

    return distribution;
  };

  // Compute average time per question from actual data
  const computeAverageTimePerQuestion = () => {
    if (!reviewQuestions || reviewQuestions.length === 0) {
      return 0;
    }

    const totalTime = reviewQuestions.reduce((sum, question) => sum + (question.timeSpent || 0), 0);
    return Math.round(totalTime / reviewQuestions.length);
  };

  // Transform examAnalysis.userExamResponses.rows for MCQ exams
  const reviewQuestions: ReviewQuestion[] =
    mcqPath && examAnalysis?.userExamResponses?.rows
      ? examAnalysis.userExamResponses.rows.map((row: any) => {
          return {
            question: row.liveMcqQuestion?.question,
            options: row.liveMcqQuestion?.options?.map((opt: any) => opt.text || opt) || [],
            selectedAnswer: row.answer ? safeParseInt(row.answer) : row.answer,
            correctAnswer:
              typeof row.liveMcqQuestion?.correct_option === "number"
                ? row.liveMcqQuestion.correct_option
                : safeParseInt(row.liveMcqQuestion?.correct_option),
            explanation: row.liveMcqQuestion?.explanation,
            difficulty: row.liveMcqQuestion?.difficult_level,
            topic: row.liveMcqQuestion?.topic?.name,
            isMarked: row.isMarked,
            timeSpent: row.timeSpent
          };
        })
      : [];

  // Filter options for analytics
  const filterOptions = [
    { value: "7d", label: "1W" },
    { value: "1m", label: "1M" },
    { value: "6m", label: "6M" },
    { value: "", label: "ALL" }
  ];

  const handleExportPDF = async () => {
    // Hide elements with .no-print
    const noPrintEls = document.querySelectorAll(".no-print");
    const prevDisplay: string[] = [];
    noPrintEls.forEach((el: any, idx: number) => {
      prevDisplay[idx] = el.style.display;
      el.style.display = "none";
    });

    // List your section IDs in the order you want them in the PDF
    const sectionIds = ["pdf-section-header", "pdf-section-time", "pdf-section-insights"];

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "a4"
    });

    for (let i = 0; i < sectionIds.length; i++) {
      const section = document.getElementById(sectionIds[i]);
      if (!section) continue;

      // Use html2canvas to render the section
      const canvas = await html2canvas(section, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#fff"
      });
      const imgData = canvas.toDataURL("image/jpeg", 1.0);

      // Calculate width/height to fit A4 landscape
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = 0;
      const imgY = 0;
      const imgW = imgWidth * ratio;
      const imgH = imgHeight * ratio;

      if (i > 0) pdf.addPage();
      pdf.addImage(imgData, "JPEG", imgX, imgY, imgW, imgH);
    }

    pdf.save("exam-results.pdf");

    // Restore .no-print elements
    noPrintEls.forEach((el: any, idx: number) => {
      el.style.display = prevDisplay[idx];
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Modern Animated Header with Stats */}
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
                  <h1 className="text-4xl font-bold">{examAnalysis?.userLiveExam?.liveExam.name || "Exam Results"}</h1>
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                    <Sparkles className="h-8 w-8 text-yellow-300" />
                  </motion.div>
                </div>
                <p className="text-lg opacity-90">AI-Powered Exam Analysis & Results</p>
                <div className="mt-4 flex items-center gap-4">
                  {/* <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                  >
                    {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  </button> */}
                  <button
                    onClick={() => setShowQuickStats(!showQuickStats)}
                    className={`rounded-lg p-2 transition-colors ${showQuickStats ? "bg-brand-primary text-white" : "bg-white/20 hover:bg-white/30"}`}
                    title="Quick Stats"
                  >
                    <BarChart3 className="h-5 w-5" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <div className="mb-4 flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-3xl font-bold">
                      #
                      {safeGetString(
                        performanceData?.subject_batch_rank || examAnalyticsData?.batch_rank || examGraphsData?.rankAndPercentileData?.rank,
                        "--"
                      )}
                    </p>
                    <p className="text-sm opacity-80">Batch Rank</p>
                  </div>
                  <Trophy className="h-12 w-12 text-yellow-300" />
                </div>
                {/* <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-flex items-center gap-2"
                >
                  <Flame className="w-5 h-5 text-orange-300" />
                  <span className="font-semibold">-- Day Streak</span>
                </motion.div> */}
              </div>
            </div>

            {/* Animated Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {[
                {
                  icon: Star,
                  label: "Score",
                  value: `${Number(examAnalysis?.userLiveExam?.score).toFixed(0)} / ${Number(examAnalysis?.userLiveExam?.liveExam?.totalMarks).toFixed(0)}`,
                  delay: 0
                },
                { icon: Gauge, label: "Percentage", value: `${examAnalysis?.userLiveExam?.percentage || 0}%`, delay: 0.1 },
                { icon: Brain, label: "Correct", value: `${examAnalysis?.userLiveExam?.correctAnswers || 0}`, delay: 0.2 },
                { icon: Users, label: "Attempted", value: `${examAnalysis?.userLiveExam?.attemptedQuestions || 0}`, delay: 0.3 },
                {
                  icon: Timer,
                  label: "Duration",
                  value: (() => {
                    if (examAnalysis?.userLiveExam?.startTime && examAnalysis?.userLiveExam?.endTime) {
                      const diffMs =
                        new Date(examAnalysis.userLiveExam.endTime).getTime() - new Date(examAnalysis.userLiveExam.startTime).getTime();
                      const minutes = Math.floor(diffMs / (1000 * 60));
                      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
                      return `${minutes}m ${seconds}s`;
                    }
                    return "--";
                  })(),
                  delay: 0.4
                },
                { icon: Medal, label: "Result", value: examAnalysis?.userLiveExam?.testResult || "--", delay: 0.5 }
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
            {/* Performance Trends Chart */}
            <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-semibold text-gray-900">Performance Trends</h3>
              <div className="h-80">
                <LineChart
                  data={{
                    labels:
                      liveExamTrends?.length < 3
                        ? ["Start", ...(liveExamTrends?.map((item: any) => item?.liveExam?.name) || []), "End"]
                        : liveExamTrends?.map((item: any) => item?.liveExam?.name) || [],
                    datasets: [
                      {
                        label: "Score",
                        data:
                          liveExamTrends?.length < 3
                            ? [0, ...(liveExamTrends?.map((item: any) => item?.score) || []), 0]
                            : liveExamTrends?.map((item: any) => item?.score) || [],
                        backgroundColor: "rgba(16, 185, 129, 0.1)",
                        borderColor: "#10b981",
                        borderWidth: 3,
                        pointBackgroundColor: "#10b981",
                        tension: 0.4,
                        fill: true
                      },
                      {
                        label: "Target Score (75%)",
                        data:
                          liveExamTrends?.length < 3
                            ? [75, ...(liveExamTrends?.map((_: any) => 75) || []), 75]
                            : liveExamTrends?.map((_: any) => 75) || [],
                        borderColor: "#f59e0b",
                        borderDash: [8, 4],
                        pointRadius: 0,
                        borderWidth: 2,
                        fill: false
                      }
                    ]
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                      tooltip: { enabled: true }
                    },
                    scales: {
                      y: {
                        min: 1,
                        max: 100,
                        grid: { color: "#f3f4f6" },
                        ticks: { stepSize: 10 }
                      },
                      x: {
                        grid: { color: "#f3f4f6" }
                      }
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>
        {/* Quick Stats Overlay */}
        <AnimatePresence>
          {showQuickStats && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="absolute left-4 top-4 z-20 w-64 rounded-xl bg-white p-4 shadow-lg dark:bg-gray-800"
            >
              <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Quick Stats</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Score</span>
                  <span className="font-medium">
                    {Number(examAnalysis?.userLiveExam?.score).toFixed(2)} /{" "}
                    {Number(examAnalysis?.userLiveExam?.liveExam?.totalMarks).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Percentage</span>
                  <span className="font-medium">{examAnalysis?.userLiveExam?.percentage || 0}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Attempted</span>
                  <span className="font-medium">{examAnalysis?.userLiveExam?.attemptedQuestions || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Correct</span>
                  <span className="font-medium">{examAnalysis?.userLiveExam?.correctAnswers || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Duration</span>
                  <span className="font-medium">
                    {(() => {
                      if (examAnalysis?.userLiveExam?.startTime && examAnalysis?.userLiveExam?.endTime) {
                        const diffMs =
                          new Date(examAnalysis.userLiveExam.endTime).getTime() - new Date(examAnalysis.userLiveExam.startTime).getTime();
                        const minutes = Math.floor(diffMs / (1000 * 60));
                        const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
                        return `${minutes}m ${seconds}s`;
                      }
                      return "--";
                    })()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Result</span>
                  <span className="font-medium">{examAnalysis?.userLiveExam?.testResult || "--"}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* Main Content Starts */}
        <div className="relative">
          {/* Exam Details */}

          {isLoading ? (
            <div className="flex min-h-[400px] items-center justify-center rounded-xl bg-white shadow-sm">
              <div className="flex flex-col items-center gap-4">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#094d88] border-t-transparent"></div>
                <p className="text-gray-600">Loading exam data...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Exam Details */}
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {/* Basic Exam Info */}
                  <div className="col-span-full space-y-4 border-b pb-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">Basic Information</h3>
                      <span className="text-sm text-gray-500">({examAnalysis?.userLiveExam?.liveExam.examType})</span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-500">Date</div>
                          <div className="font-medium">
                            {examAnalysis?.userLiveExam?.liveExam?.examDate
                              ? new Date(examAnalysis?.userLiveExam?.liveExam?.examDate).toLocaleDateString("en-GB")
                              : "-"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-500">Start Time</div>
                          <div className="font-medium">
                            {examAnalysis?.userLiveExam?.liveExam?.startTime
                              ? new Date(`2000-01-01T${examAnalysis?.userLiveExam?.liveExam?.startTime}`).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true
                                })
                              : "-"}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Timer className="h-5 w-5 text-gray-400" />
                        <div>
                          <div className="text-sm text-gray-500">End Time</div>
                          <div className="font-medium">
                            {examAnalysis?.userLiveExam?.liveExam?.endTime
                              ? new Date(`2000-01-01T${examAnalysis?.userLiveExam?.liveExam?.endTime}`).toLocaleTimeString("en-US", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true
                                })
                              : "-"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
                  {/* Question Stats & Results in 2 columns */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Question Statistics</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-gray-50 p-2">
                        <div className="text-sm text-gray-600">Total Questions</div>
                        <div className="text-xl font-semibold">{examAnalysis?.userLiveExam?.liveExam?.totalQuestions}</div>
                      </div>
                      <div className="rounded-lg bg-blue-50 p-2">
                        <div className="text-sm text-gray-600">Attempted</div>
                        <div className="text-xl font-semibold">{examAnalysis?.userLiveExam?.attemptedQuestions}</div>
                      </div>
                      <div className="rounded-lg bg-green-50 p-2">
                        <div className="text-sm text-gray-600">Correct</div>
                        <div className="text-xl font-semibold">{examAnalysis?.userLiveExam?.correctAnswers}</div>
                      </div>
                      <div className="rounded-lg bg-red-50 p-2">
                        <div className="text-sm text-gray-600">Incorrect</div>
                        <div className="text-xl font-semibold">
                          {examAnalysis?.userLiveExam?.attemptedQuestions
                            ? examAnalysis?.userLiveExam?.attemptedQuestions - examAnalysis?.userLiveExam?.correctAnswers
                            : 0}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Results</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-gray-50 p-2">
                        <div className="text-sm text-gray-600">Score / Total</div>
                        <div className="text-xl font-semibold">
                          {Number(examAnalysis?.userLiveExam?.score).toFixed(2)} /{" "}
                          {Number(examAnalysis?.userLiveExam?.liveExam?.totalMarks).toFixed(2)}
                        </div>
                      </div>
                      <div className="rounded-lg bg-blue-50 p-2">
                        <div className="text-sm text-gray-600">Percentage</div>
                        <div className="text-xl font-semibold">
                          {examAnalysis?.userLiveExam?.percentage ? `${examAnalysis?.userLiveExam?.percentage}%` : "0%"}
                        </div>
                      </div>
                      {examAnalysis?.userLiveExam?.testResult && (
                        <div
                          className={`rounded-lg p-2 ${examAnalysis?.userLiveExam?.testResult === "Pass" ? "bg-green-50" : "bg-red-50"}`}
                        >
                          <div className="text-sm text-gray-600">Result</div>
                          <div className="text-xl font-semibold">{examAnalysis?.userLiveExam?.testResult === "Pass" ? "Pass" : "Fail"}</div>
                        </div>
                      )}
                      <div className="rounded-lg bg-purple-50 p-2">
                        <div className="text-sm text-gray-600">Duration</div>
                        <div className="text-xl font-semibold">
                          {examAnalysis?.userLiveExam?.startTime && examAnalysis?.userLiveExam?.endTime
                            ? (() => {
                                const diffMs =
                                  new Date(examAnalysis.userLiveExam.endTime).getTime() -
                                  new Date(examAnalysis.userLiveExam.startTime).getTime();
                                const hours = Math.floor(diffMs / (1000 * 60 * 60));
                                const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
                                const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
                                return `${hours > 0 ? `${hours}h ` : ""}${minutes > 0 ? `${minutes}m ` : ""}${seconds}s`;
                              })()
                            : "-"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Analytics Section */}
                  {mcqPath && (
                    <div className="col-span-full mt-6 border-t pt-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold text-gray-900">Analytics & Reports</h3>
                        </div>
                        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                          <div className="flex items-center gap-3">
                            <BarChart3 className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-medium text-blue-900">Advanced Analytics Available</p>
                              <p className="text-xs text-blue-700">
                                Switch to the "Analytics" tab above to view comprehensive performance insights, AI recommendations, and
                                detailed reports.
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                          {/* <button
                            onClick={() => setSelectedAnalysisTab('analytics')}
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white p-4 text-sm font-medium text-gray-700 shadow-md transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 hover:shadow-lg active:translate-y-0 active:shadow-sm"
                          >
                            <Target className="h-5 w-5" />
                            <span>View Advanced Analytics</span>
                          </button> */}

                          <button
                            onClick={() => setShowAiAnalyticsModal(true)}
                            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white p-4 text-sm font-medium text-gray-700 shadow-md transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 hover:shadow-lg active:translate-y-0 active:shadow-sm"
                          >
                            <Brain className="h-5 w-5" />
                            <span>AI-Powered Analysis</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Answer Modal */}
              {showAnswerModal && selectedAnswer && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b px-6 py-4">
                      <h3 className="text-xl font-bold text-gray-800">📝 Question & Answer</h3>
                      <button
                        onClick={() => setShowAnswerModal(false)}
                        className="rounded-full p-2 text-gray-600 hover:bg-gray-100 hover:text-black"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    {/* Content */}
                    <div className="space-y-6 px-6 py-6">
                      <div>
                        <h2 className="mb-3 text-lg font-semibold text-gray-800">{selectedAnswer.question}</h2>

                        {/* Options */}
                        <div className="space-y-3">
                          {selectedAnswer.options?.map((option, idx) => {
                            const correctIndex = safeParseInt(selectedAnswer.correctAnswer, -1);
                            const isCorrect = idx === correctIndex;
                            const isSelected = option === selectedAnswer.answer;
                            const isIncorrectSelection = isSelected && !isCorrect;
                            const isUnanswered = selectedAnswer.answer === null || selectedAnswer.answer === undefined;

                            return (
                              <div
                                key={idx}
                                className={`relative flex items-center rounded-lg border-2 px-4 py-3 transition-all ${
                                  isCorrect
                                    ? "border-green-500 bg-green-50"
                                    : isSelected && !isCorrect
                                      ? "border-red-500 bg-red-50"
                                      : isUnanswered && isCorrect
                                        ? "border-green-500 bg-green-50"
                                        : "border-gray-200 bg-white"
                                } ${isCorrect ? "font-semibold" : ""} `}
                              >
                                <div className="flex items-center justify-between">
                                  <span>
                                    <strong>Option {idx + 1}:</strong> {option}
                                  </span>

                                  {/* Badges */}
                                  {isCorrect && (
                                    <span className="ml-4 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                      Correct
                                    </span>
                                  )}
                                  {isIncorrectSelection && (
                                    <span className="ml-4 inline-block rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700">
                                      Your Answer
                                    </span>
                                  )}
                                  {isUnanswered && isCorrect && (
                                    <span className="ml-4 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                                      Correct Answer (Not Selected)
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Summary */}
                        <div className="mt-6 space-y-2 text-sm">
                          <p>
                            <strong className="text-gray-700">Your Answer:</strong>{" "}
                            <span
                              className={
                                selectedAnswer.answer === selectedAnswer.options?.[safeParseInt(selectedAnswer.correctAnswer, -1)]
                                  ? "font-semibold text-green-700"
                                  : "font-semibold text-red-600"
                              }
                            >
                              {selectedAnswer.answer != null ? "Option " + (safeParseInt(selectedAnswer.answer) + 1) : "Not Answered"}
                            </span>
                          </p>

                          <p>
                            <strong className="text-gray-700">Correct Answer:</strong>{" "}
                            <span className="font-semibold text-green-700">
                              {selectedAnswer.options?.[safeParseInt(selectedAnswer.correctAnswer, -1)]}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Analytics Modal */}
              {showAiAnalyticsModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4 backdrop-blur-sm"
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl"
                  >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-brand-primary to-brand-secondary p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-white/20 p-2">
                            <Brain className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-white">AI-Powered Analytics</h3>
                            <p className="text-blue-100">Comprehensive performance insights and learning recommendations</p>
                          </div>
                        </div>
                        <button
                          onClick={() => setShowAiAnalyticsModal(false)}
                          className="rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/30"
                        >
                          <X className="h-6 w-6" />
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
                      {/* Educational Analytics Section */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="overflow-hidden rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-indigo-50"
                      >
                        <button
                          onClick={() => toggleSection("relevancy")}
                          className="flex w-full items-center gap-4 p-6 text-left transition-colors hover:bg-purple-100/50"
                        >
                          <div className="rounded-xl bg-purple-100 p-3">
                            <Target className="h-6 w-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xl font-semibold text-purple-900">Educational Analytics</div>
                            <div className="text-purple-700">Detailed learning performance analysis and insights</div>
                          </div>
                          <div className="rounded-lg bg-purple-100 p-2">
                            {isSectionExpanded("relevancy") ? (
                              <ChevronUp className="h-5 w-5 text-purple-600" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-purple-600" />
                            )}
                          </div>
                        </button>

                        <AnimatePresence>
                          {isSectionExpanded("relevancy") && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="px-6 pb-6"
                            >
                              {Object.keys(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.educational_analytics || {})
                                .length > 0 ? (
                                <div className="space-y-4">
                                  {Object.entries(
                                    examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.educational_analytics || {}
                                  ).map(([key, value]) => (
                                    <div key={key} className="rounded-xl border border-purple-200 bg-white p-4 shadow-sm">
                                      <div className="flex items-start gap-3">
                                        <div className="mt-1 rounded-lg bg-purple-100 p-2">
                                          <Lightbulb className="h-4 w-4 text-purple-600" />
                                        </div>
                                        <div className="flex-1">
                                          <h4 className="mb-2 font-semibold capitalize text-purple-900">{key.replace(/_/g, " ")}</h4>
                                          <p className="whitespace-pre-wrap leading-relaxed text-purple-800">{String(value)}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="rounded-xl border border-purple-200 bg-white p-8 text-center">
                                  <div className="mx-auto mb-3 w-fit rounded-full bg-purple-100 p-3">
                                    <Brain className="h-8 w-8 text-purple-400" />
                                  </div>
                                  <h4 className="mb-2 font-medium text-purple-900">No Educational Analytics Available</h4>
                                  <p className="text-purple-600">Complete more assessments to generate detailed analytics</p>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Personality Analytics Section */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50"
                      >
                        <button
                          onClick={() => toggleSection("approach")}
                          className="flex w-full items-center gap-4 p-6 text-left transition-colors hover:bg-emerald-100/50"
                        >
                          <div className="rounded-xl bg-emerald-100 p-3">
                            <Brain className="h-6 w-6 text-emerald-600" />
                          </div>
                          <div className="flex-1">
                            <div className="text-xl font-semibold text-emerald-900">Personality Analytics</div>
                            <div className="text-emerald-700">Behavioral patterns and learning style analysis</div>
                          </div>
                          <div className="rounded-lg bg-emerald-100 p-2">
                            {isSectionExpanded("approach") ? (
                              <ChevronUp className="h-5 w-5 text-emerald-600" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-emerald-600" />
                            )}
                          </div>
                        </button>

                        <AnimatePresence>
                          {isSectionExpanded("approach") && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="px-6 pb-6"
                            >
                              {Object.keys(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.personality_analytics || {})
                                .length > 0 ? (
                                <div className="space-y-4">
                                  {Object.entries(
                                    examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.personality_analytics || {}
                                  ).map(([key, value]) => (
                                    <div key={key} className="rounded-xl border border-emerald-200 bg-white p-4 shadow-sm">
                                      <div className="flex items-start gap-3">
                                        <div className="mt-1 rounded-lg bg-emerald-100 p-2">
                                          <Users className="h-4 w-4 text-emerald-600" />
                                        </div>
                                        <div className="flex-1">
                                          <h4 className="mb-2 font-semibold capitalize text-emerald-900">{key.replace(/_/g, " ")}</h4>
                                          <p className="whitespace-pre-wrap leading-relaxed text-emerald-800">{String(value)}</p>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <div className="rounded-xl border border-emerald-200 bg-white p-8 text-center">
                                  <div className="mx-auto mb-3 w-fit rounded-full bg-emerald-100 p-3">
                                    <Users className="h-8 w-8 text-emerald-400" />
                                  </div>
                                  <h4 className="mb-2 font-medium text-emerald-900">No Personality Analytics Available</h4>
                                  <p className="text-emerald-600">Complete more assessments to generate behavioral insights</p>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Quick Action Buttons */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex gap-4 pt-4"
                      >
                        {/* <button
                          onClick={() => setSelectedAnalysisTab('analytics')}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-6 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                        >
                          <BarChart3 className="h-5 w-5" />
                          View Full Analytics
                        </button> */}
                        <button
                          onClick={() => setShowAiAnalyticsModal(false)}
                          className="rounded-xl bg-gray-100 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-200"
                        >
                          Close
                        </button>
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* Below the main stats, add the tabbed interface and analysis sections */}
              <div className="mt-8">
                <div className="mb-6 flex gap-2 rounded-lg bg-gray-100 p-1">
                  {["overview", "detailed", "analytics"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSelectedAnalysisTab(tab as any)}
                      className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${selectedAnalysisTab === tab ? "bg-white text-brand-primary shadow-sm" : "text-gray-600 hover:text-gray-900"}`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                {/* Analytics Tab - Integrated from Results2Page */}
                {selectedAnalysisTab === "analytics" && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                    {/* Analytics Header with Export */}
                    <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm">
                      <div>
                        <h3 className="mb-2 text-2xl font-bold text-gray-900">Advanced Analytics</h3>
                        <p className="text-gray-600">Comprehensive performance insights and AI recommendations</p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => examGraphs({ examId: userData?.examTarget?.id || "", liveExamId: examId || "" })}
                          className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary"
                        >
                          <RefreshCcw className="h-4 w-4" />
                          <span>Refresh</span>
                        </button>
                        <button
                          onClick={() => setShowExportModal(true)}
                          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-white transition-colors hover:bg-green-700"
                        >
                          <Download className="h-4 w-4" />
                          <span>Export PDF</span>
                        </button>
                      </div>
                    </div>

                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Performance Trend</h2>
                        {examAnalysis?.userLiveExam?.perpection?.["Performance Trend"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Performance Trend"]}
                            </div>
                          </div>
                        )}
                      </div>

                      {performanceLineChartData && Object.keys(performanceLineChartData).length > 0 ? (
                        <div className="h-[300px]">
                          <LineChart
                            data={{
                              labels: Object.values(performanceLineChartData).map((item: any) => item.test_date),
                              datasets: [
                                {
                                  label: "Accuracy (%)",
                                  data: Object.values(performanceLineChartData).map((item: any) => item.avg_accuracy),
                                  borderColor: "#10b981",
                                  backgroundColor: "rgba(16, 185, 129, 0.1)",
                                  borderWidth: 3,
                                  fill: true,
                                  tension: 0.4
                                }
                              ]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: { display: false },
                                tooltip: {
                                  enabled: true,
                                  callbacks: {
                                    label: (context: any) => `${context.parsed.y}%`
                                  }
                                }
                              },
                              scales: {
                                y: {
                                  min: 0,
                                  max: 100,
                                  ticks: {
                                    callback: (value: any) => `${value}%`
                                  }
                                }
                              }
                            }}
                          />
                        </div>
                      ) : (
                        <div className="flex h-64 items-center justify-center text-gray-500">No performance data available</div>
                      )}
                    </div>

                    {/* Topic Detail Performance & Live Exam Performance Graphs */}
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                      {/* Topic Detail Performance */}
                      <div className="rounded-xl bg-white p-6 shadow">
                        <div className="mb-4 flex items-center gap-2">
                          <h2 className="text-lg font-semibold">Topic Detail Performance</h2>
                          {examAnalysis?.userLiveExam?.perpection?.["Topic Detail Performance"] && (
                            <div className="group relative">
                              <HelpCircle className="h-4 w-4 text-gray-400" />
                              <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                                {examAnalysis.userLiveExam.perpection["Topic Detail Performance"]}
                              </div>
                            </div>
                          )}
                        </div>
                        {topicDetailsData && topicDetailsData?.length > 0 ? (
                          <div className="h-[300px]">
                            <BarChart
                              data={{
                                labels: topicDetailsData.map((item: any) => item.topic_name),
                                datasets: [
                                  {
                                    label: "Avg Score",
                                    data: topicDetailsData.map((item: any) => item.avg_score),
                                    backgroundColor: "#10b981",
                                    borderColor: "#059669",
                                    borderWidth: 2,
                                    borderRadius: 6
                                  },
                                  {
                                    label: "Accuracy %",
                                    data: topicDetailsData.map((item: any) => item.accuracy_percent),
                                    backgroundColor: "#3b82f6",
                                    borderColor: "#2563eb",
                                    borderWidth: 2,
                                    borderRadius: 6
                                  }
                                ]
                              }}
                              options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                  legend: { display: true },
                                  tooltip: { enabled: true }
                                },
                                scales: {
                                  x: {
                                    ticks: {
                                      maxRotation: 45,
                                      minRotation: 45
                                    }
                                  },
                                  y: {
                                    beginAtZero: true
                                  }
                                }
                              }}
                            />
                          </div>
                        ) : (
                          <div className="flex h-64 items-center justify-center text-gray-500">No topic performance data available</div>
                        )}
                      </div>

                      {/* Live Exam Performance */}
                      <div className="rounded-xl bg-white p-6 shadow">
                        <div className="mb-4 flex items-center gap-2">
                          <h2 className="text-lg font-semibold">Live Exam Performance</h2>
                          {examAnalysis?.userLiveExam?.perpection?.["Live Exam Performance"] && (
                            <div className="group relative">
                              <HelpCircle className="h-4 w-4 text-gray-400" />
                              <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                                {examAnalysis.userLiveExam.perpection["Live Exam Performance"]}
                              </div>
                            </div>
                          )}
                        </div>
                        {liveExamPerformanceData && liveExamPerformanceData.length > 0 ? (
                          <div className="h-[300px]">
                            <BarChart
                              data={{
                                labels: liveExamPerformanceData.map((item: any) => item.exam_title),
                                datasets: [
                                  {
                                    label: "% Score",
                                    data: liveExamPerformanceData.map((item: any) => item.percentage),
                                    backgroundColor: "#10b981",
                                    borderColor: "#059669",
                                    borderWidth: 2,
                                    borderRadius: 6
                                  },
                                  {
                                    label: "Time Taken (s)",
                                    data: liveExamPerformanceData.map((item: any) => item.time_taken),
                                    backgroundColor: "#f59e0b",
                                    borderColor: "#d97706",
                                    borderWidth: 2,
                                    borderRadius: 6
                                  }
                                ]
                              }}
                              options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                  legend: { display: true },
                                  tooltip: { enabled: true }
                                },
                                scales: {
                                  x: {
                                    ticks: {
                                      maxRotation: 45,
                                      minRotation: 45
                                    }
                                  },
                                  y: {
                                    beginAtZero: true
                                  }
                                }
                              }}
                            />
                          </div>
                        ) : (
                          <div className="flex h-64 items-center justify-center text-gray-500">No live exam performance data available</div>
                        )}
                      </div>
                    </div>

                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h3 className="text-lg font-semibold text-gray-900">Subject Heatmap Performance</h3>
                        {examAnalysis?.userLiveExam?.perpection?.["Subject Heatmap Performance"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Subject Heatmap Performance"]}
                            </div>
                          </div>
                        )}
                      </div>
                      {!accuracyHeatmapData || accuracyHeatmapData.length === 0 ? (
                        <div className="flex h-64 items-center justify-center">
                          <div className="text-center text-gray-500">
                            <Activity className="mx-auto mb-2 h-12 w-12 text-gray-300" />
                            <p>No subject performance data available</p>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[350px]">
                          <RadarChart
                            data={{
                              labels: accuracyHeatmapData.map((item: any) => item.subject_name),
                              datasets: [
                                {
                                  label: "Accuracy %",
                                  data: accuracyHeatmapData.map((item: any) => item.accuracy_percent),
                                  borderColor: "#10b981",
                                  backgroundColor: "rgba(16, 185, 129, 0.2)",
                                  borderWidth: 2,
                                  pointRadius: 4
                                },
                                {
                                  label: "Avg Score",
                                  data: accuracyHeatmapData.map((item: any) => item.avg_score),
                                  borderColor: "#3b82f6",
                                  backgroundColor: "rgba(59, 130, 246, 0.2)",
                                  borderWidth: 2,
                                  pointRadius: 4
                                },
                                {
                                  label: "Attempts",
                                  data: accuracyHeatmapData.map((item: any) => item.attempts),
                                  borderColor: "#f59e0b",
                                  backgroundColor: "rgba(245, 158, 11, 0.2)",
                                  borderWidth: 2,
                                  pointRadius: 4
                                },
                                {
                                  label: "Intensity Level",
                                  data: accuracyHeatmapData.map((item: any) => item.intensity_level),
                                  borderColor: "#ef4444",
                                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                                  borderWidth: 2,
                                  pointRadius: 4
                                }
                              ]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: { display: true },
                                tooltip: { enabled: true }
                              },
                              scales: {
                                r: {
                                  min: 0,
                                  max: 100,
                                  ticks: {
                                    stepSize: 20
                                  }
                                }
                              }
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Subject Wise Performance</h2>
                        {examAnalysis?.userLiveExam?.perpection?.["Subject Wise Performance"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Subject Wise Performance"]}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="h-[350px]">
                        <BarChart
                          data={{
                            labels: subjectPerformanceData?.map((item: any) => item.subject_name) || [],
                            datasets: [
                              {
                                label: "Avg Accuracy %",
                                data: subjectPerformanceData?.map((item: any) => item.avg_accuracy_percentage) || [],
                                backgroundColor: "#10b981",
                                borderColor: "#059669",
                                borderWidth: 2,
                                borderRadius: 6
                              },
                              {
                                label: "Avg Score",
                                data: subjectPerformanceData?.map((item: any) => item.avg_score) || [],
                                backgroundColor: "#3b82f6",
                                borderColor: "#2563eb",
                                borderWidth: 2,
                                borderRadius: 6
                              },
                              {
                                label: "Pass Rate %",
                                data: subjectPerformanceData?.map((item: any) => item.pass_rate_percentage) || [],
                                backgroundColor: "#f59e0b",
                                borderColor: "#d97706",
                                borderWidth: 2,
                                borderRadius: 6
                              },
                              {
                                label: "Attempt Completion %",
                                data: subjectPerformanceData?.map((item: any) => item.attempt_completion_ratio) || [],
                                backgroundColor: "#ef4444",
                                borderColor: "#dc2626",
                                borderWidth: 2,
                                borderRadius: 6
                              }
                            ]
                          }}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { display: true },
                              tooltip: {
                                enabled: true,
                                callbacks: {
                                  label: (context: any) => {
                                    const value = context.parsed.y;
                                    return `${context.dataset.label}: ${typeof value === "number" ? value.toFixed(2) : value}`;
                                  }
                                }
                              }
                            },
                            scales: {
                              x: {
                                ticks: {
                                  maxRotation: 45,
                                  minRotation: 45
                                }
                              },
                              y: {
                                beginAtZero: true
                              }
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* --- Duration Wise Performance --- */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Duration Wise Performance</h2>
                        {examAnalysis?.userLiveExam?.perpection?.["Duration Wise Performance"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Duration Wise Performance"]}
                            </div>
                          </div>
                        )}
                      </div>
                      {!durationVsMarksData || durationVsMarksData.length === 0 ? (
                        <div className="flex h-64 items-center justify-center">
                          <div className="text-center text-gray-500">
                            <Timer className="mx-auto mb-2 h-12 w-12 text-gray-300" />
                            <p>No duration performance data available</p>
                          </div>
                        </div>
                      ) : (
                        <div className="h-[350px]">
                          <BarChart
                            data={{
                              labels: durationVsMarksData.map((item: any) => item.exam_name),
                              datasets: [
                                {
                                  label: "Duration (min)",
                                  data: durationVsMarksData.map((item: any) => item.duration_minutes),
                                  backgroundColor: "#10b981",
                                  borderColor: "#059669",
                                  borderWidth: 2,
                                  borderRadius: 6
                                },
                                {
                                  label: "Marks Obtained",
                                  data: durationVsMarksData.map((item: any) => item.marks_obtained),
                                  backgroundColor: "#3b82f6",
                                  borderColor: "#2563eb",
                                  borderWidth: 2,
                                  borderRadius: 6
                                },
                                {
                                  label: "Accuracy %",
                                  data: durationVsMarksData.map((item: any) => item.accuracy_percentage),
                                  backgroundColor: "#f59e0b",
                                  borderColor: "#d97706",
                                  borderWidth: 2,
                                  borderRadius: 6
                                }
                              ]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: { display: true },
                                tooltip: {
                                  enabled: true,
                                  callbacks: {
                                    label: (context: any) => {
                                      const value = context.parsed.y;
                                      return `${context.dataset.label}: ${typeof value === "number" ? value.toFixed(2) : value}`;
                                    }
                                  }
                                }
                              },
                              scales: {
                                x: {
                                  ticks: {
                                    maxRotation: 45,
                                    minRotation: 45
                                  }
                                },
                                y: {
                                  beginAtZero: true
                                }
                              }
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {/* --- Exam Summary Charts --- */}
                    {/* 1. Pie Chart: Answer Distribution */}
                    {/* <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Answer Distribution</h2>
                      </div>
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <RePie
                            data={[
                              { name: "Correct", value: Number(examGraphsData?.examSummary?.correctAnswers || 0) },
                              { name: "Incorrect", value: Number(examGraphsData?.examSummary?.incorrectAnswers || 0) },
                              { name: "Unanswered", value: Number(examGraphsData?.examSummary?.unansweredQuestions || 0) }
                            ]}
                            // dataKey="value"
                            // nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={70}
                            label
                          >
                            <ReCell fill="#10b981" />
                            <ReCell fill="#ef4444" />
                            <ReCell fill="#fbbf24" />
                          </RePie>
                          <ReTooltip />
                          <ReCell />
                        </PieChart>
                      </ResponsiveContainer>
                    </div> */}

                    {/* 2. Bar Chart: Topic Analysis */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Topic Analysis</h2>
                        {examAnalysis?.userLiveExam?.perpection?.["Topic Analysis"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Topic Analysis"]}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="h-[260px]">
                        <BarChart
                          data={{
                            labels: topicAnalysis?.map((t: any) => t.topicName) || [],
                            datasets: [
                              {
                                label: "Attempted",
                                data: topicAnalysis?.map((t: any) => Number(t.attemptedQuestions)) || [],
                                backgroundColor: "#6366f1",
                                borderColor: "#4f46e5",
                                borderWidth: 2,
                                borderRadius: 6
                              },
                              {
                                label: "Correct",
                                data: topicAnalysis?.map((t: any) => Number(t.correctAnswers)) || [],
                                backgroundColor: "#10b981",
                                borderColor: "#059669",
                                borderWidth: 2,
                                borderRadius: 6
                              },
                              {
                                label: "Incorrect",
                                data: topicAnalysis?.map((t: any) => Number(t.incorrectAnswers)) || [],
                                backgroundColor: "#ef4444",
                                borderColor: "#dc2626",
                                borderWidth: 2,
                                borderRadius: 6
                              }
                            ]
                          }}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { display: true },
                              tooltip: { enabled: true }
                            },
                            scales: {
                              x: {
                                ticks: {
                                  maxRotation: 45,
                                  minRotation: 45
                                }
                              },
                              y: {
                                beginAtZero: true
                              }
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* 3. Line Chart: Live Exam Trends */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <div className="mb-4 flex items-center gap-2">
                        <h2 className="text-lg font-semibold">Live Exam Trends</h2>
                        {examAnalysis?.userLiveExam?.perpection?.["Live Exam Trends"] && (
                          <div className="group relative">
                            <HelpCircle className="h-4 w-4 text-gray-400" />
                            <div className="absolute left-0 top-full z-10 hidden w-64 rounded-lg bg-gray-800 p-2 text-sm text-white group-hover:block">
                              {examAnalysis.userLiveExam.perpection["Live Exam Trends"]}
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="h-[260px]">
                        <LineChart
                          data={{
                            labels: liveExamTrends?.map((item: any) => item.liveExam?.name || "Exam") || [],
                            datasets: [
                              {
                                label: "Percentage",
                                data: liveExamTrends?.map((item: any) => Number(item.percentage)) || [],
                                borderColor: "#10b981",
                                backgroundColor: "rgba(16, 185, 129, 0.1)",
                                borderWidth: 3,
                                fill: true,
                                tension: 0.4
                              },
                              {
                                label: "Score",
                                data: liveExamTrends?.map((item: any) => Number(item.score)) || [],
                                borderColor: "#f59e0b",
                                backgroundColor: "rgba(245, 158, 11, 0.1)",
                                borderWidth: 3,
                                fill: true,
                                tension: 0.4
                              }
                            ]
                          }}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { display: true },
                              tooltip: { enabled: true }
                            },
                            scales: {
                              y: {
                                beginAtZero: true
                              }
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* 4. Progress Bar: Pass Likelihood */}
                    <div className="mb-8 rounded-xl bg-white p-6 shadow">
                      <h2 className="mb-4 text-lg font-semibold">Pass Likelihood</h2>
                      <div className="mb-2 h-4 w-full rounded-full bg-gray-200">
                        <div
                          className="h-4 rounded-full bg-green-500 transition-all duration-500"
                          style={{ width: `${passLikelihood?.passLikelyhoodScale}%` }}
                        />
                      </div>
                      <div className="text-xs text-gray-700">{passLikelihood?.passLikelyhoodMessage}</div>
                    </div>

                    {/* Topic Details Table */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.4 }}
                      className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="flex items-center gap-2 text-lg font-semibold">
                          <FileText className="h-5 w-5 text-gray-600" />
                          Detailed Topic Performance
                        </h2>
                      </div>
                      {isTopicDetailsLoading ? (
                        <div className="flex h-32 items-center justify-center">
                          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent"></div>
                        </div>
                      ) : !topicDetailsData || topicDetailsData.length === 0 ? (
                        <div className="py-8 text-center text-gray-500">
                          <FileText className="mx-auto mb-2 h-12 w-12 text-gray-300" />
                          <p>No detailed topic performance data available</p>
                        </div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Topic</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Total Questions</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Attempts</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Correct</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Accuracy</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Avg Time</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Performance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {(topicDetailsData || []).map((topic: any, idx: number) => {
                                const accuracy = parseFloat(topic.accuracy_percent || 0);
                                return (
                                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{topic.topic_name}</td>
                                    <td className="px-4 py-3 text-center">{topic.total_questions || "--"}</td>
                                    <td className="px-4 py-3 text-center">{topic.attempts || "--"}</td>
                                    <td className="px-4 py-3 text-center">{topic.total_correct || "--"}</td>
                                    <td className="px-4 py-3 text-center">
                                      <span
                                        className={`font-medium ${accuracy >= 80 ? "text-green-600" : accuracy >= 60 ? "text-yellow-600" : "text-red-600"}`}
                                      >
                                        {accuracy.toFixed(1)}%
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-center">{parseFloat(topic.avg_time_spent || 0).toFixed(1)}s</td>
                                    <td className="px-4 py-3 text-center">
                                      <span
                                        className={`rounded-full px-2 py-1 text-xs font-medium ${
                                          topic.performance_category?.toLowerCase() === "strong"
                                            ? "bg-green-100 text-green-700"
                                            : topic.performance_category?.toLowerCase() === "average"
                                              ? "bg-yellow-100 text-yellow-700"
                                              : "bg-red-100 text-red-700"
                                        }`}
                                      >
                                        {topic.performance_category || "N/A"}
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </motion.div>

                    {/* AI Insights and Recommendations */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                      {/* Insights */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                        className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h2 className="flex items-center gap-2 text-lg font-semibold">
                            <Brain className="h-5 w-5 text-blue-600" />
                            AI Insights
                          </h2>
                          <button className="rounded-full bg-blue-50 p-1 text-blue-500 hover:bg-blue-100">
                            <Zap className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mb-6 flex flex-col items-center">
                          {/* Pass Likelihood Gauge */}
                          <div className="relative flex h-[150px] w-[300px] items-center justify-center">
                            <svg width="300" height="150" viewBox="0 0 160 80">
                              <defs>
                                <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
                                  <stop offset="0%" stopColor="#ff9800" />
                                  <stop offset="50%" stopColor="#ffc107" />
                                  <stop offset="100%" stopColor="#43cea2" />
                                </linearGradient>
                              </defs>
                              {/* Background track */}
                              <path d="M20,80 A60,60 0 0,1 140,80" fill="none" stroke="#f3f4f6" strokeWidth="16" strokeDasharray="188.5" />
                              {/* Progress arc */}
                              <path
                                d="M20,80 A60,60 0 0,1 140,80"
                                fill="none"
                                stroke="url(#gaugeGradient)"
                                strokeWidth="16"
                                strokeDasharray="188.5"
                                strokeDashoffset={`${188.5 - (Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale) * 188.5) / 100}`}
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-end pt-8">
                              <span className="text-3xl font-bold text-gray-900">
                                {Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale || 0).toFixed(1)}%
                              </span>
                              <span className="text-sm text-gray-500">Pass Likelihood</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h3 className="mb-2 text-base font-semibold">At-Risk Topics</h3>
                          <div className="space-y-2">
                            {topicAnalysis?.length === 0 ? (
                              <div className="py-4 text-center text-gray-500">
                                <AlertTriangle className="mx-auto mb-2 h-8 w-8 text-gray-300" />
                                <p>No topics to show</p>
                                <p className="text-sm">Complete more tests to see your at-risk topics</p>
                              </div>
                            ) : (
                              topicAnalysis
                                ?.filter((item: any) => {
                                  const percentage =
                                    (Number(item?.correctAnswers) /
                                      (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) *
                                    100;
                                  return percentage < 75;
                                })
                                .map((item: any) => {
                                  const percentage =
                                    (Number(item?.correctAnswers) /
                                      (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) *
                                    100;
                                  let bgColor = "bg-red-50";
                                  let textColor = "text-red-700";
                                  let iconBgColor = "bg-red-100";
                                  let iconColor = "text-red-500";
                                  let statusText = "needs immediate attention";

                                  if (percentage >= 60) {
                                    bgColor = "bg-yellow-50";
                                    textColor = "text-yellow-700";
                                    iconBgColor = "bg-yellow-100";
                                    iconColor = "text-yellow-500";
                                    statusText = "needs improvement";
                                  }

                                  return (
                                    <div key={item?.topicName} className={`flex items-center gap-3 rounded-lg ${bgColor} p-3`}>
                                      <span
                                        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${iconBgColor} ${iconColor}`}
                                      >
                                        <AlertTriangle className="h-4 w-4" />
                                      </span>
                                      <div>
                                        <span className={`font-medium ${textColor}`}>{item?.topicName}</span>
                                        <span className={`block text-xs ${textColor}`}>
                                          {percentage.toFixed(2)}% accuracy - {statusText}
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })
                            )}
                          </div>
                        </div>
                      </motion.div>

                      {/* Personalized Recommendations */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.0 }}
                        className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <h2 className="flex items-center gap-2 text-lg font-semibold">
                            <Lightbulb className="h-5 w-5 text-yellow-600" />
                            AI Recommendations
                          </h2>
                        </div>
                        <div className="space-y-4">
                          {Object.keys(examGraphsData?.aiRecommendations || {}).length > 0 ? (
                            <>
                              {(() => {
                                const bgColors = ["bg-blue-50", "bg-green-50", "bg-purple-50", "bg-yellow-50", "bg-pink-50"];
                                const textColors = [
                                  "text-blue-900",
                                  "text-green-900",
                                  "text-purple-900",
                                  "text-yellow-900",
                                  "text-pink-900"
                                ];
                                return Object.keys(examGraphsData?.aiRecommendations || {}).map((key: string, index: number) => {
                                  const value = examGraphsData?.aiRecommendations[key];
                                  if (typeof value === "object" && !Array.isArray(value)) {
                                    return (
                                      <div key={key} className={`rounded-lg ${bgColors[index % bgColors.length]} p-4`}>
                                        <h3 className="mb-2 font-semibold capitalize">{key.replace("_", " ")}</h3>
                                        <ul className="space-y-2">
                                          {Object.entries(value || {}).map(([subKey, subValue]) => (
                                            <li key={subKey} className={`${textColors[index % textColors.length]} text-xs`}>
                                              <span className="text-sm font-medium capitalize">{subKey.replace("_", " ")}: </span>
                                              {String(subValue)}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    );
                                  } else if (Array.isArray(value)) {
                                    return (
                                      <div key={key} className={`rounded-lg ${bgColors[index % bgColors.length]} p-4`}>
                                        <h3 className="mb-2 font-semibold capitalize">{key.replace("_", " ")}</h3>
                                        <ul className="list-disc space-y-1 pl-5">
                                          {value.map((item: string, itemIndex: number) => (
                                            <li key={itemIndex} className={`${textColors[index % textColors.length]} text-sm`}>
                                              {item}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    );
                                  }
                                  return null;
                                });
                              })()}
                            </>
                          ) : (
                            <div className="py-8 text-center text-gray-500">
                              <Brain className="mx-auto mb-2 h-12 w-12 text-gray-300" />
                              <p>No Recommendations</p>
                              <p className="text-sm">There are no AI recommendations available for this exam.</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {/* Existing tabs - Overview, Detailed, Comparative */}
                {selectedAnalysisTab === "overview" && (
                  <>
                    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                      {/* Strengths */}
                      <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                          <Shield className="h-5 w-5 text-green-600" />
                          Your Strengths
                        </h3>
                        {showLoading ? (
                          <div className="flex h-32 items-center justify-center">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent"></div>
                          </div>
                        ) : !topicAnalysis ||
                          topicAnalysis.filter(
                            (item: any) => (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 > 75
                          ).length === 0 ? (
                          <div className="text-center text-gray-500">No topics to show. Complete more tests to see your strengths.</div>
                        ) : (
                          <div className="space-y-3">
                            {topicAnalysis.map((item: any, idx: number) => {
                              const percentage =
                                (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) *
                                100;
                              if (percentage > 75) {
                                return (
                                  <div key={item?.topicName || idx} className="rounded-lg border border-green-100 bg-green-50 p-3">
                                    <div className="mb-2 flex items-center justify-between">
                                      <span className="font-medium text-green-900">{item?.topicName}</span>
                                      <span className="text-sm text-green-700">{percentage.toFixed(2)}%</span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-green-100">
                                      <div
                                        className="h-full bg-gradient-to-r from-green-400 to-emerald-500"
                                        style={{ width: `${percentage.toFixed(2)}%` }}
                                      />
                                    </div>
                                    {item?.topicDescription && <p className="mt-1 text-xs text-gray-600">{item.topicDescription}</p>}
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        )}
                      </div>
                      {/* Areas to Improve */}
                      <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                          <Target className="h-5 w-5 text-red-600" />
                          Areas to Improve
                        </h3>
                        {showLoading ? (
                          <div className="flex h-32 items-center justify-center">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent"></div>
                          </div>
                        ) : !topicAnalysis ||
                          topicAnalysis.filter(
                            (item: any) => (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 <= 75
                          ).length === 0 ? (
                          <div className="text-center text-gray-500">
                            No topics to show. Complete more tests to see your areas for improvement.
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {topicAnalysis.map((item: any, idx: number) => {
                              const percentage =
                                (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) *
                                100;
                              if (percentage <= 75) {
                                return (
                                  <div key={item?.topicName || idx} className="rounded-lg border border-red-100 bg-red-50 p-3">
                                    <div className="mb-2 flex items-center justify-between">
                                      <span className="font-medium text-red-900">{item?.topicName}</span>
                                      <span className="text-sm text-red-700">{percentage.toFixed(2)}%</span>
                                    </div>
                                    <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-red-100">
                                      <div
                                        className="h-full bg-gradient-to-r from-red-400 to-pink-500"
                                        style={{ width: `${percentage.toFixed(2)}%` }}
                                      />
                                    </div>
                                    {item?.topicDescription && (
                                      <p className="mt-1 flex items-start gap-1 text-xs text-red-700">
                                        <Lightbulb className="mt-0.5 h-3 w-3" />
                                        {item.topicDescription}
                                      </p>
                                    )}
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                    {/* Time Distribution Chart */}
                    <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                      <h3 className="mb-4 text-lg font-semibold text-gray-900">Time Distribution</h3>
                      <div className="h-64">
                        <BarChart
                          data={{
                            labels: ["0-30s", "31-60s", "61-90s", "91-120s", ">120s"],
                            datasets: [
                              {
                                label: "Questions",
                                data: computeTimeDistribution(),
                                backgroundColor: ["#10b981", "#22d3ee", "#f59e0b", "#f97316", "#ef4444"],
                                borderRadius: 8,
                                borderWidth: 2,
                                borderColor: "#ffffff"
                              }
                            ]
                          }}
                          options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            plugins: {
                              legend: { display: false },
                              tooltip: { enabled: true }
                            },
                            scales: {
                              y: {
                                min: 0,
                                max: Math.max(1, ...computeTimeDistribution()),
                                grid: { color: "#f3f4f6" }
                              },
                              x: { grid: { color: "#f3f4f6" } }
                            }
                          }}
                        />
                      </div>
                      <div className="mt-4 flex items-center gap-6 text-sm">
                        <span className="flex items-center gap-1 font-medium text-purple-600">
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Optimal: 60s/question
                        </span>
                        <span className="flex items-center gap-1 font-medium text-gray-600">
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                          Your Avg: {computeAverageTimePerQuestion()}s
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {selectedAnalysisTab === "detailed" && (
                  <div className="space-y-6">
                    {/* Student Performance Analytics */}
                    {performanceData && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
                      >
                        <div className="mb-6 flex items-center gap-3">
                          <div className="rounded-xl bg-gradient-to-r from-purple-100 to-indigo-100 p-3">
                            <BarChart3 className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">Performance Analytics</h3>
                            <p className="text-gray-600">Subject: {safeGetString(performanceData?.subject_name, "Unknown Subject")}</p>
                          </div>
                        </div>

                        {/* Performance Overview Cards */}
                        <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                          {/* Overall Performance */}
                          <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
                            <div className="mb-3 flex items-center gap-3">
                              <div className="rounded-lg bg-blue-100 p-2">
                                <TrendingUp className="h-5 w-5 text-blue-600" />
                              </div>
                              <span className="text-sm font-medium text-blue-900">Overall Performance</span>
                            </div>
                            <div className="space-y-2">
                              <p className="text-3xl font-bold text-blue-900">
                                {safeParseFloat(performanceData?.subject_avg_percentage).toFixed(1)}%
                              </p>
                              <p className="text-sm text-blue-700">Average Score</p>
                              <div className="flex items-center gap-2 text-xs">
                                <span className="text-blue-600">
                                  Best: {safeParseFloat(performanceData?.subject_best_percentage).toFixed(1)}%
                                </span>
                                <span className="text-blue-500">•</span>
                                <span className="text-blue-600">
                                  Worst: {safeParseFloat(performanceData?.subject_worst_percentage).toFixed(1)}%
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Accuracy */}
                          <div className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-6">
                            <div className="mb-3 flex items-center gap-3">
                              <div className="rounded-lg bg-green-100 p-2">
                                <Target className="h-5 w-5 text-green-600" />
                              </div>
                              <span className="text-sm font-medium text-green-900">Accuracy</span>
                            </div>
                            <div className="space-y-2">
                              <p className="text-3xl font-bold text-green-900">
                                {safeParseFloat(performanceData?.subject_accuracy_percentage).toFixed(1)}%
                              </p>
                              <p className="text-sm text-green-700">Correct Rate</p>
                              <div className="text-xs text-green-600">
                                {safeParseInt(performanceData?.subject_total_correct)}/
                                {safeParseInt(performanceData?.subject_total_attempted)} Correct
                              </div>
                            </div>
                          </div>

                          {/* Rank & Percentile */}
                          <div className="rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50 p-6">
                            <div className="mb-3 flex items-center gap-3">
                              <div className="rounded-lg bg-yellow-100 p-2">
                                <Trophy className="h-5 w-5 text-yellow-600" />
                              </div>
                              <span className="text-sm font-medium text-yellow-900">Ranking</span>
                            </div>
                            <div className="space-y-2">
                              <p className="text-3xl font-bold text-yellow-900">#{safeParseInt(performanceData?.subject_batch_rank)}</p>
                              <p className="text-sm text-yellow-700">Batch Rank</p>
                              <div className="text-xs text-yellow-600">
                                {safeParseFloat(performanceData?.subject_percentile).toFixed(1)}th Percentile
                              </div>
                            </div>
                          </div>

                          {/* Speed Performance */}
                          <div className="rounded-xl border border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-6">
                            <div className="mb-3 flex items-center gap-3">
                              <div className="rounded-lg bg-purple-100 p-2">
                                <Timer className="h-5 w-5 text-purple-600" />
                              </div>
                              <span className="text-sm font-medium text-purple-900">Speed</span>
                            </div>
                            <div className="space-y-2">
                              <p className="text-3xl font-bold text-purple-900">
                                {safeParseFloat(performanceData?.avg_question_time_seconds).toFixed(1)}s
                              </p>
                              <p className="text-sm text-purple-700">Avg per Question</p>
                              <div className="text-xs text-purple-600">
                                Range: {safeParseFloat(performanceData?.fastest_question_time)}s -{" "}
                                {safeParseFloat(performanceData?.slowest_question_time)}s
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Charts Section */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                          {/* Performance vs Batch Average */}
                          <div className="rounded-xl bg-gray-50 p-6">
                            <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                              <BarChart3 className="h-5 w-5 text-blue-600" />
                              Performance vs Batch Average
                            </h4>
                            <div className="h-64">
                              <BarChart
                                data={{
                                  labels: ["Your Performance", "Batch Average"],
                                  datasets: [
                                    {
                                      label: "Percentage",
                                      data: [
                                        safeParseFloat(performanceData?.subject_avg_percentage),
                                        safeParseFloat(performanceData?.subject_batch_avg_percentage)
                                      ],
                                      backgroundColor: ["#10b981", "#64748b"],
                                      borderRadius: 8,
                                      barPercentage: 0.6,
                                      borderWidth: 2,
                                      borderColor: "#ffffff"
                                    }
                                  ]
                                }}
                                options={{
                                  responsive: true,
                                  maintainAspectRatio: false,
                                  plugins: {
                                    legend: { display: false }
                                  },
                                  scales: {
                                    y: {
                                      beginAtZero: true,
                                      max: 100,
                                      grid: { color: "#f1f5f9" }
                                    },
                                    x: {
                                      grid: { display: false }
                                    }
                                  }
                                }}
                              />
                            </div>
                            <div className="mt-4 rounded-lg bg-blue-50 p-3">
                              <p className="text-sm text-blue-800">
                                <strong>Performance Gap:</strong> {safeParseFloat(performanceData?.performance_vs_batch_avg) > 0 ? "+" : ""}
                                {safeParseFloat(performanceData?.performance_vs_batch_avg).toFixed(1)}% vs batch average
                              </p>
                            </div>
                          </div>

                          {/* Speed-based Performance */}
                          <div className="rounded-xl bg-gray-50 p-6">
                            <h4 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900">
                              <Timer className="h-5 w-5 text-purple-600" />
                              Speed-based Accuracy
                            </h4>
                            <div className="h-64">
                              <PieChart
                                data={{
                                  labels: ["Fast Answers", "Medium Speed", "Slow Answers", "Very Slow"],
                                  datasets: [
                                    {
                                      data: [
                                        safeParseInt(performanceData?.fast_total_questions),
                                        safeParseInt(performanceData?.medium_speed_total_questions),
                                        safeParseInt(performanceData?.slow_total_questions),
                                        safeParseInt(performanceData?.very_slow_total_questions)
                                      ],
                                      backgroundColor: ["#10b981", "#f59e0b", "#ef4444", "#6b7280"],
                                      borderWidth: 3,
                                      borderColor: "#ffffff"
                                    }
                                  ]
                                }}
                                options={{
                                  responsive: true,
                                  maintainAspectRatio: false,
                                  plugins: {
                                    legend: {
                                      position: "bottom",
                                      labels: { boxWidth: 12 }
                                    }
                                  }
                                }}
                              />
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                              <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded bg-green-500"></div>
                                <span>Fast: {safeParseFloat(performanceData?.fast_accuracy).toFixed(1)}% accuracy</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded bg-amber-500"></div>
                                <span>Medium: {safeParseFloat(performanceData?.medium_speed_accuracy).toFixed(1)}% accuracy</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded bg-red-500"></div>
                                <span>Slow: {safeParseFloat(performanceData?.slow_accuracy).toFixed(1)}% accuracy</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded bg-gray-500"></div>
                                <span>V.Slow: {safeParseFloat(performanceData?.very_slow_accuracy).toFixed(1)}% accuracy</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Performance Insights */}
                        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                          {/* Performance Category */}
                          <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-blue-50 p-4">
                            <div className="mb-2 flex items-center gap-2">
                              <Medal className="h-5 w-5 text-indigo-600" />
                              <span className="font-medium text-indigo-900">Performance Category</span>
                            </div>
                            <p className="text-lg font-bold text-indigo-900">
                              {safeGetString(performanceData?.subject_performance_category, "Unknown")}
                            </p>
                            <p className="text-sm text-indigo-700">Current Level</p>
                          </div>

                          {/* Performance Trend */}
                          <div className="rounded-xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-4">
                            <div className="mb-2 flex items-center gap-2">
                              <TrendingUp className="h-5 w-5 text-green-600" />
                              <span className="font-medium text-green-900">Trend</span>
                            </div>
                            <p className="text-lg font-bold text-green-900">
                              {safeGetString(performanceData?.performance_trend, "Unknown")}
                            </p>
                            <p className="text-sm text-green-700">Recent Pattern</p>
                          </div>

                          {/* Total Exams */}
                          <div className="rounded-xl border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-4">
                            <div className="mb-2 flex items-center gap-2">
                              <FileText className="h-5 w-5 text-orange-600" />
                              <span className="font-medium text-orange-900">Total Exams</span>
                            </div>
                            <p className="text-lg font-bold text-orange-900">{safeParseInt(performanceData?.subject_total_exams)}</p>
                            <p className="text-sm text-orange-700">In {safeGetString(performanceData?.subject_name, "Unknown Subject")}</p>
                          </div>
                        </div>

                        {/* Detailed Metrics */}
                        <div className="mt-6 rounded-xl bg-gray-50 p-6">
                          <h4 className="mb-4 text-lg font-semibold text-gray-900">Detailed Metrics</h4>
                          <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-lg bg-white p-3">
                              <p className="text-gray-600">Time Consistency</p>
                              <p className="font-bold text-gray-900">
                                {safeParseFloat(performanceData?.time_consistency_std).toFixed(2)}s std
                              </p>
                            </div>
                            <div className="rounded-lg bg-white p-3">
                              <p className="text-gray-600">Questions Answered</p>
                              <p className="font-bold text-gray-900">{safeParseInt(performanceData?.total_questions_answered)}</p>
                            </div>
                            <div className="rounded-lg bg-white p-3">
                              <p className="text-gray-600">Last Exam Score</p>
                              <p className="font-bold text-gray-900">{safeParseFloat(performanceData?.last_exam_percentage).toFixed(1)}%</p>
                            </div>
                            <div className="rounded-lg bg-white p-3">
                              <p className="text-gray-600">Student Status</p>
                              <p className="font-bold text-green-600">{safeGetString(performanceData?.student_status, "Unknown")}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Loading State for Performance Data */}
                    {isPerformanceLoading && (
                      <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
                        <div className="flex items-center justify-center">
                          <div className="mr-3 h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent"></div>
                          <p className="text-gray-600">Loading performance analytics...</p>
                        </div>
                      </div>
                    )}

                    {/* Error State for Performance Data */}
                    {performanceError && (
                      <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                          <div>
                            <h3 className="font-semibold text-red-900">Failed to load performance data</h3>
                            <p className="text-sm text-red-700">Unable to fetch student performance analytics</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Detailed Topic Analysis */}
                    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                      <h3 className="mb-4 text-lg font-semibold text-gray-900">Detailed Topic Analysis</h3>
                      {showLoading ? (
                        <div className="flex h-32 items-center justify-center">
                          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-primary border-t-transparent"></div>
                        </div>
                      ) : !topicAnalysis || topicAnalysis.length === 0 ? (
                        <div className="text-center text-gray-500">No topic analysis data available.</div>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b border-gray-200">
                                <th className="px-4 py-3 text-left font-medium text-gray-700">Topic</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Questions</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Correct</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Accuracy</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Avg Time</th>
                                <th className="px-4 py-3 text-center font-medium text-gray-700">Performance</th>
                              </tr>
                            </thead>
                            <tbody>
                              {topicAnalysis.map((topic: any, idx: number) => {
                                const percentage =
                                  (Number(topic?.correctAnswers) /
                                    (Number(topic?.attemptedQuestions) + Number(topic?.unansweredQuestions))) *
                                  100;
                                return (
                                  <tr key={topic?.topicName || idx} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{topic?.topicName}</td>
                                    <td className="px-4 py-3 text-center">{topic?.attemptedQuestions + topic?.unansweredQuestions}</td>
                                    <td className="px-4 py-3 text-center">{topic?.correctAnswers}</td>
                                    <td className="px-4 py-3 text-center">
                                      <span
                                        className={`font-medium ${percentage >= 80 ? "text-green-600" : percentage >= 60 ? "text-yellow-600" : "text-red-600"}`}
                                      >
                                        {percentage.toFixed(2)}%
                                      </span>
                                    </td>
                                    <td className="px-4 py-3 text-center">{topic?.duration || "--"}s</td>
                                    <td className="px-4 py-3">
                                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                                        <div
                                          className={`h-full ${percentage >= 80 ? "bg-gradient-to-r from-green-400 to-emerald-500" : percentage >= 60 ? "bg-gradient-to-r from-yellow-400 to-amber-500" : "bg-gradient-to-r from-red-400 to-pink-500"}`}
                                          style={{ width: `${percentage.toFixed(2)}%` }}
                                        />
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Export Modal */}
                <AnimatePresence>
                  {showExportModal && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
                    >
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="mx-4 w-full max-w-md rounded-2xl bg-white p-6"
                      >
                        <h3 className="mb-4 text-xl font-bold">Export Analytics Report</h3>
                        <p className="mb-6 text-gray-600">
                          Generate a comprehensive PDF report of your exam analytics and performance insights.
                        </p>
                        <div className="flex gap-3">
                          <button
                            onClick={() => {
                              handleExportPDF();
                              setShowExportModal(false);
                            }}
                            className="flex-1 rounded-lg bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-secondary"
                          >
                            Export PDF
                          </button>
                          <button
                            onClick={() => setShowExportModal(false)}
                            className="flex-1 rounded-lg bg-gray-200 px-4 py-2 text-gray-800 transition-colors hover:bg-gray-300"
                          >
                            Cancel
                          </button>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Question Review */}
              {mcqPath && reviewQuestions.length > 0 && <QuestionReview filteredQuestions={reviewQuestions} />}
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
