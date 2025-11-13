import {
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Grid,
  Flag,
  AlertCircle,
  XCircle,
  Save,
  Send,
  Bookmark,
  BookmarkCheck,
  Eye,
  EyeOff,
  Calculator,
  Pause,
  Play,
  RotateCcw,
  List,
  HelpCircle,
  AlertTriangle,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Settings,
  Zap,
  Brain,
  Lightbulb,
  MessageSquare,
  Moon,
  Sun,
  BarChart3,
  Timer,
  Keyboard,
  MousePointer,
  ArrowUpRight,
  RefreshCw,
  Target,
  Trophy,
  Users,
  Star,
  Medal,
  Flame,
  Shield,
  Sparkles,
  Hash,
  Gauge,
  LineChart,
  Share2
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { ClassTestLoadingTransition } from "../components/ClassTestLoadingTransition";
import TimesUpModal from "../components/TimesUpModal";
import { resetLiveExam, setLiveExamAnswers, setLiveExamCurrentQuestion, setLiveExamQuestions } from "../redux/Slices/userData";
import { useLiveExamGetQuestionsQuery, useLiveExamSubmitMutation } from "../redux/apiService/examApisService";
import { motion, AnimatePresence } from "framer-motion";
import { toasts } from "../utils/Toast";

type ConfidenceLevel = "not_at_all" | "slightly" | "moderately" | "very" | "extremely" | null;

interface Subject {
  id: string;
  name: string;
}
interface Topic {
  id: string;
  name: string;
}
interface CD {
  id: string;
  name: string;
  email: string;
}
interface ApiQuestion {
  id: string;
  question: string;
  image: string | null;
  statements: string[];
  options: string[];
  difficult_level: string;
  correct_option: string;
  status: string;
  question_generate_type: string;
  question_status: string;
  paper_set: number;
  remarks: string | null;
  explanation: string | null;
  is_upsc_question: boolean | null;
  cd_live_exams_id: string;
  live_exam_id: string;
  cd_id: string;
  topic_id: string;
  subject_id: string;
  batch_id: string | null;
  previously_used_in: string | null;
  previously_data: any | null;
  v_ques_type: number;
  is_bct: boolean | null;
  is_ect: boolean | null;
  is_cum: boolean | null;
  pyramid_level: string | null;
  url: string | null;
  instructions: string;
  question_type: string;
  additional_tags: string | null;
  question_generation_request_id: string | null;
  tlLiveExamId: string;
  isDecoupleQuestion: number;
  isDecoupleApproved: number;
  rejectionCount: number;
  cd_live_exam_sections_id: string;
  questionBankId: string | null;
  isFromQuestionBank: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  tlId: string;
  cdLiveExamsId: string;
  subjectId: string;
  exam_sections_id: string | null;
  subject: Subject;
  topic: Topic;
  cd: CD;
}

// Interface for tracking time per question
interface QuestionTime {
  questionId: string;
  timeSpent: number; // in seconds
  isActive: boolean;
}

const questionsPerPage = 15;
export function Test2Page() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();
  const examId = state?.examId;
  const examDate = state?.examDate;
  const endTime = state?.endTime;

  useEffect(() => {
    if (!examId || !examDate || !endTime || !startTime) {
      navigate("/exam-live");
      return;
    }

    const examDateObj = new Date(examDate);
    const [hours, minutes] = startTime.split(":").map(Number);
    const startTimeObj = new Date(examDateObj);
    startTimeObj.setHours(hours, minutes, 0, 0);

    const now = new Date();
    if (startTimeObj > now) {
      navigate("/exam-live");
      return;
    }
  }, [examId, examDate, endTime, navigate]);

  const [showLoading, setShowLoading] = useState(true);
  const [confidenceLevels, setConfidenceLevels] = useState<ConfidenceLevel[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [testStarted, setTestStarted] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageApi, setCurrentPageApi] = useState<number>(1);
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [showTimesUpModal, setShowTimesUpModal] = useState(false);
  const [questionTimes, setQuestionTimes] = useState<QuestionTime[]>([]);
  const [currentQuestionStartTime, setCurrentQuestionStartTime] = useState<number | null>(null);
  const timeTrackingInterval = useRef<NodeJS.Timeout | null>(null);

  // Timer persistence key
  const timerStorageKey = `exam_timers_${examId}`;

  // Timer persistence functions
  const saveTimersToStorage = (timers: QuestionTime[]) => {
    try {
      localStorage.setItem(
        timerStorageKey,
        JSON.stringify({
          timers,
          lastUpdated: Date.now()
        })
      );
    } catch (error) {
      console.error("Failed to save timers to localStorage:", error);
    }
  };

  const loadTimersFromStorage = (): QuestionTime[] => {
    try {
      const stored = localStorage.getItem(timerStorageKey);
      if (stored) {
        const data = JSON.parse(stored);
        // Only load if data is less than 24 hours old (for safety)
        if (data.lastUpdated && Date.now() - data.lastUpdated < 24 * 60 * 60 * 1000) {
          return data.timers || [];
        }
      }
    } catch (error) {
      console.error("Failed to load timers from localStorage:", error);
    }
    return [];
  };

  // New enhanced features
  const [darkMode, setDarkMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showAIHint, setShowAIHint] = useState(false);
  const [confidenceLevel, setConfidenceLevel] = useState<"low" | "medium" | "high" | null>(null);
  const [showQuickStats, setShowQuickStats] = useState(false);
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");
  const [showCalculator, setShowCalculator] = useState(false);
  const [calculatorValue, setCalculatorValue] = useState("0");
  const [showQuestionPalette, setShowQuestionPalette] = useState(true);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [examResult, setExamResult] = useState<any>(null);
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const [isAutoSubmitting, setIsAutoSubmitting] = useState(false);

  const TOTAL_TIME_IN_SECONDS = (() => {
    const examDateObj = new Date(examDate);
    const [hours, minutes] = endTime?.split(":").map(Number);
    const endTimeObj = new Date(examDateObj);
    endTimeObj.setHours(hours, minutes, 0, 0);
    return Math.floor(endTimeObj.getTime() / 1000) - Math.floor(Date.now() / 1000);
  })();

  useEffect(() => {
    setTimeLeft(Math.max(0, TOTAL_TIME_IN_SECONDS));
  }, [TOTAL_TIME_IN_SECONDS]);

  // Ensure timeLeft never goes below 0
  useEffect(() => {
    if (timeLeft < 0) {
      setTimeLeft(0);
    }
  }, [timeLeft]);

  // Get states from Redux with proper initialization
  const questions = useSelector((state: any) => state.userData?.userLiveExam?.questions || []) as ApiQuestion[];
  const currentQuestion = useSelector((state: any) => state?.userData.userLiveExam?.currentQuestion || 0) as number;
  const answers = useSelector((state: any) => state.userData.userLiveExam?.answers || []) as { questionId: string; answerIndex: number }[];
  const startTime = useSelector((state: any) => state.userData.userLiveExam?.startTime || null) as string | null;

  const { data: examQuestionsResponse, isLoading: isLoadingQuestions } = useLiveExamGetQuestionsQuery({
    examId,
    page: currentPageApi,
    limit: questionsPerPage
  });
  const [liveExamSubmit, { isLoading: isLiveExamSubmitLoading }] = useLiveExamSubmitMutation();

  // Initialize question times when questions are loaded
  useEffect(() => {
    if (questions.length > 0) {
      // Load existing timers from localStorage
      const savedTimers = loadTimersFromStorage();
      const savedTimerMap = new Map(savedTimers.map((timer) => [timer.questionId, timer]));

      // Always ensure questionTimes array matches all questions
      const currentQuestionIds = new Set(questionTimes.map((qt) => qt.questionId));
      const newQuestions = questions.filter((q) => !currentQuestionIds.has(q.id));

      if (newQuestions.length > 0) {
        const newQuestionTimes = newQuestions.map((question: ApiQuestion) => {
          // Check if we have saved timer data for this question
          const savedTimer = savedTimerMap.get(question.id);
          return {
            questionId: question.id,
            timeSpent: savedTimer?.timeSpent || 0, // Use saved time or start from 0
            isActive: false
          };
        });
        setQuestionTimes((prev) => [...prev, ...newQuestionTimes]);
      }
    }
  }, [questions]);

  // Start time tracking when a question becomes active
  useEffect(() => {
    if (questions.length > 0 && questionTimes.length > 0 && testStarted && !isExamSubmitted) {
      const currentQuestionId = questions[currentQuestion]?.id;

      if (currentQuestionId) {
        // Stop tracking previous question
        if (timeTrackingInterval.current) {
          clearInterval(timeTrackingInterval.current);
        }
        // Start tracking current question
        setCurrentQuestionStartTime(Date.now());
        // Update question times to mark current question as active
        setQuestionTimes((prev) =>
          prev.map((qt) => ({
            ...qt,
            isActive: qt.questionId === currentQuestionId
          }))
        );

        // Start interval to track time
        timeTrackingInterval.current = setInterval(() => {
          setQuestionTimes((prev) => {
            const updated = prev.map((qt) => (qt.questionId === currentQuestionId ? { ...qt, timeSpent: qt.timeSpent + 1 } : qt));
            // Save to localStorage after updating
            saveTimersToStorage(updated);
            return updated;
          });
        }, 1000);
      }
    }

    // Cleanup interval on unmount or question change
    return () => {
      if (timeTrackingInterval.current) {
        clearInterval(timeTrackingInterval.current);
      }
    };
  }, [currentQuestion, questions, testStarted, isExamSubmitted]);

  useEffect(() => {
    // Start time tracking when test starts for the first question
    if (testStarted && questions.length > 0 && questionTimes.length > 0 && currentQuestion === 0 && !isExamSubmitted) {
      const currentQuestionId = questions[0]?.id;
      if (currentQuestionId && !timeTrackingInterval.current) {
        setCurrentQuestionStartTime(Date.now());
        // Mark first question as active
        setQuestionTimes((prev) =>
          prev.map((qt, index) => ({
            ...qt,
            isActive: index === 0
          }))
        );
        // Start the interval for first question
        timeTrackingInterval.current = setInterval(() => {
          setQuestionTimes((prev) => {
            const updated = prev.map((qt) => (qt.questionId === currentQuestionId ? { ...qt, timeSpent: qt.timeSpent + 1 } : qt));
            // Save to localStorage after updating
            saveTimersToStorage(updated);
            return updated;
          });
        }, 1000);
      }
    }
  }, [testStarted, questions.length, questionTimes.length, currentQuestion, isExamSubmitted]);

  // Function to get total time spent on a question
  const getQuestionTimeSpent = (questionId: string): number => {
    if (!questionId) return 0;
    const questionTime = questionTimes.find((qt) => qt.questionId === questionId);
    return questionTime ? questionTime.timeSpent : 0;
  };

  // Function to format time display
  const formatTime = (seconds: number): string => {
    const safeSeconds = Math.max(0, seconds); // Ensure seconds is never negative
    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  // Function to log all question times
  const logQuestionTimes = () => {
    let totalTimeSpent = 0;
    const timeReport = questionTimes.map((qt) => {
      // const question = questions.find((q) => q.id === qt.questionId);
      const timeSpent = qt.timeSpent;
      totalTimeSpent += timeSpent;
      return {
        timeSpent
      };
    });
    return timeReport;
  };

  // Enhanced utility functions
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const playSound = (type: "select" | "navigate" | "submit") => {
    if (!soundEnabled) return;
    // Add sound implementation
  };

  // Calculator functions
  const handleCalculatorInput = (value: string) => {
    if (value === "C") {
      setCalculatorValue("0");
    } else if (value === "=") {
      try {
        setCalculatorValue(eval(calculatorValue).toString());
      } catch {
        setCalculatorValue("Error");
      }
    } else {
      setCalculatorValue((prev) => (prev === "0" ? value : prev + value));
    }
  };

  const getFontSizeClass = () => {
    switch (fontSize) {
      case "small":
        return "text-sm";
      case "large":
        return "text-lg";
      default:
        return "text-base";
    }
  };

  const stats = {
    answered: answers.filter((a: any) => a?.answerIndex !== null).length,
    marked: 0, // Add marked questions logic if needed
    notVisited: questions.length - answers.filter((a: any) => a?.answerIndex !== null).length
  };

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Don't prevent unload if exam is already submitted, auto-submitting, or time has expired
      if (isExamSubmitted || isAutoSubmitting || timeLeft === 0 || showTimesUpModal) {
        return;
      }
      
      e.preventDefault();
      e.returnValue = "";
      return "";
    };

    // Only beforeunload will handle actual page navigation
    // Tab switching alerts have been removed to prevent interruption of auto-submission

    // Push initial state to ensure we can catch the back button
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [navigate, isExamSubmitted, isAutoSubmitting, timeLeft, showTimesUpModal]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!testStarted) return;

      switch (e.key) {
        case "ArrowLeft":
          if (currentQuestion > 0) {
            dispatch(setLiveExamCurrentQuestion(currentQuestion - 1));
          }
          break;
        case "ArrowRight":
          if (currentQuestion < questions.length - 1) {
            dispatch(setLiveExamCurrentQuestion(currentQuestion + 1));
          }
          break;
        case "1":
        case "2":
        case "3":
        case "4":
          if (!e.ctrlKey && !e.metaKey) {
            handleAnswer(parseInt(e.key) - 1);
          }
          break;
        case "m":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            // Add mark question functionality
          }
          break;
        case "c":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            setShowCalculator(!showCalculator);
          }
          break;
        case "f":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            toggleFullscreen();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [currentQuestion, testStarted, showCalculator, questions.length]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (testStarted && timeLeft > 0 && !isExamSubmitted) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Stop all timers immediately when time is up
            setIsAutoSubmitting(true);
            
            // Stop question timer
            if (timeTrackingInterval.current) {
              clearInterval(timeTrackingInterval.current);
              timeTrackingInterval.current = null;
            }
            
            setShowTimesUpModal(true);
            return 0;
          }
          return Math.max(0, prev - 1); // Ensure time never goes negative
        });
      }, 1000);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [testStarted, timeLeft, isExamSubmitted]);

  // Additional effect to handle auto-submission when time runs out
  useEffect(() => {
    if (timeLeft === 0 && testStarted && !isExamSubmitted && !showTimesUpModal) {
      // If time is up and we haven't shown the modal yet, show it
      setShowTimesUpModal(true);
    }
  }, [timeLeft, testStarted, isExamSubmitted, showTimesUpModal]);

  // Backup auto-submission effect - ensures exam is submitted when time runs out
  useEffect(() => {
    if (timeLeft === 0 && testStarted && !isExamSubmitted) {
      // Add a small delay to allow TimesUpModal to show first
      const autoSubmitTimer = setTimeout(() => {
        if (!isExamSubmitted) {
          console.log("Auto-submitting exam due to time expiration");
          setIsAutoSubmitting(true);
          handleConfirmSubmit();
        }
      }, 3000); // 3 seconds delay to allow TimesUpModal to complete

      return () => clearTimeout(autoSubmitTimer);
    }
  }, [timeLeft, testStarted, isExamSubmitted]);

  // Direct auto-submission when time reaches 0
  useEffect(() => {
    if (timeLeft === 0 && testStarted && isAutoSubmitting && !isExamSubmitted) {
      // Force submission after a short delay
      const forceSubmitTimer = setTimeout(() => {
        console.log("Force submitting exam...");
        handleConfirmSubmit();
      }, 1000);

      return () => clearTimeout(forceSubmitTimer);
    }
  }, [timeLeft, testStarted, isAutoSubmitting, isExamSubmitted]);

  // Emergency auto-submission - ensures exam is submitted when time is 0
  useEffect(() => {
    if (timeLeft === 0 && testStarted && !isExamSubmitted) {
      const emergencyTimer = setTimeout(() => {
        console.log("Emergency auto-submission triggered");
        if (!isExamSubmitted) {
          setIsAutoSubmitting(true);
          handleConfirmSubmit();
        }
      }, 5000); // 5 seconds emergency fallback

      return () => clearTimeout(emergencyTimer);
    }
  }, [timeLeft, testStarted, isExamSubmitted]);

  useEffect(() => {
    if (examQuestionsResponse?.rows) {
      // debugger;
      const totalQuestions = examQuestionsResponse.count;
      const questionsList = examQuestionsResponse.rows;
      // Update questions - merge new questions with existing ones
      const existingQuestionIds = new Set(questions.map((q) => q.id));
      const newQuestions = questionsList.filter((q: ApiQuestion) => !existingQuestionIds.has(q.id));
      if (newQuestions.length > 0) {
        dispatch(setLiveExamQuestions([...questions, ...newQuestions]));
        // Initialize answers for new questions only
        const newAnswers = newQuestions.map((q: ApiQuestion) => ({
          questionId: q.id,
          answerIndex: null
        }));
        // Merge with existing answers
        const existingAnswerIds = new Set(answers.map((a) => a.questionId));
        const answersToAdd = newAnswers.filter((na: { questionId: string }) => !existingAnswerIds.has(na.questionId));
        if (answersToAdd.length > 0) {
          dispatch(setLiveExamAnswers([...answers, ...answersToAdd]));
        }
      }
      setTestStarted(true);
      setShowLoading(false);
      if (totalQuestions > questions.length + newQuestions.length) {
        if (currentPage === currentPageApi) {
          setCurrentPageApi(currentPageApi + 1);
        }
      }
    }
  }, [examQuestionsResponse, dispatch, currentPage]);

  // useEffect(() => {
  //   if (examQuestionsResponse?.rows) {
  //     const questionsList = examQuestionsResponse.rows;
  //     const existingQuestionIds = new Set(questions.map((q) => q.id));
  //     const newQuestions = questionsList.filter((q: ApiQuestion) => !existingQuestionIds.has(q.id));
  //   }
  // }, [examQuestionsResponse]);

  const handleLoadingComplete = async () => {
    try {
      if (!examQuestionsResponse?.rows || !Array.isArray(examQuestionsResponse.rows)) {
        throw new Error("Invalid response format from API");
      }
      const totalQuestions = examQuestionsResponse.count;
      const questionsList = examQuestionsResponse.rows;
      dispatch(
        setLiveExamQuestions([
          ...questions,
          ...questionsList.filter((q: ApiQuestion) => !questions.some((existingQ: ApiQuestion) => existingQ.id === q.id))
        ])
      );
      dispatch(setLiveExamAnswers(new Array(totalQuestions).fill(null)));
      dispatch(setLiveExamCurrentQuestion(0));
      setTestStarted(true);
      setShowLoading(false);
    } catch (error) {
      console.error("Error fetching exam questions::::", error);
      setShowLoading(false);
    }
  };

  const handleAnswer = (answerIndex: number) => {
    const questionId = questions[currentQuestion].id;
    const newAnswers = [...answers];
    const existingAnswerIndex = newAnswers.findIndex((a) => a.questionId === questionId);

    if (existingAnswerIndex !== -1) {
      // If this answer is already selected, remove it
      if (newAnswers[existingAnswerIndex].answerIndex === answerIndex) {
        newAnswers.splice(existingAnswerIndex, 1);
        console.log("newAnswers", newAnswers);
      } else {
        // Otherwise update to new answer
        newAnswers[existingAnswerIndex] = {
          questionId,
          answerIndex
        };
      }
    } else {
      newAnswers.push({
        questionId,
        answerIndex
      });
    }

    dispatch(setLiveExamAnswers(newAnswers));
  };

  const handleConfidenceLevel = (level: ConfidenceLevel) => {
    const newConfidenceLevels = [...confidenceLevels];
    newConfidenceLevels[currentQuestion] = level;
    setConfidenceLevels(newConfidenceLevels);
  };

  const handleSubmit = async () => {
    if (isLiveExamSubmitLoading) return; // Prevent multiple submissions
    setShowConsentModal(true);
  };

  const handleConfirmSubmit = async () => {
    console.log("handleConfirmSubmit called", { isLiveExamSubmitLoading, isExamSubmitted, isAutoSubmitting });
    
    if (isLiveExamSubmitLoading) {
      console.log("Returning early due to loading state");
      return; // Prevent multiple submissions during API call
    }
    
    // Only prevent if already submitted and not auto-submitting
    if (isExamSubmitted && !isAutoSubmitting) {
      console.log("Returning early due to already submitted");
      return;
    }

    console.log("Proceeding with exam submission...");
    // Stop all timers immediately when exam is submitted
    setIsExamSubmitted(true);
    
    // Stop question timer
    if (timeTrackingInterval.current) {
      clearInterval(timeTrackingInterval.current);
      timeTrackingInterval.current = null;
    }

    // Log question times before submitting
    const timeReport = logQuestionTimes();

    // Convert answers array to the required format
    const mappedAnswers = answers.reduce(
      (acc, { questionId, answerIndex }) => {
        const questionTimeData = questionTimes.find((qt) => qt.questionId === questionId);
        const timeSpentForQuestion = questionTimeData ? questionTimeData.timeSpent : 0;

        acc[questionId] = {
          answerIndex,
          timeSpent: timeSpentForQuestion
        };
        return acc;
      },
      {} as Record<string, { answerIndex: number | null; timeSpent: number }> // Fixed type
    );

    try {
      const testData = {
        answers: mappedAnswers,
        liveExamId: examId,
        timeUsed: TOTAL_TIME_IN_SECONDS - timeLeft,
        startTime: startTime
      };

      console.log("Submitting exam with data:", testData);
      const result = await liveExamSubmit(testData).unwrap();
      console.log("Exam submission result:", result);
      // Clear timer data from localStorage after successful submission
      try {
        localStorage.removeItem(timerStorageKey);
      } catch (error) {
        console.error("Failed to clear timer data:", error);
      }
      
      // Reset auto-submitting state
      setIsAutoSubmitting(false);
      
      // Show result modal with the response data
      if (result) {
        setExamResult(result);
        setShowResultModal(true);
      } else {
        // Fallback if no result data
        dispatch(resetLiveExam());
        navigate("/exam-live");
      }
    } catch (error) {
      console.error("Error submitting test:", error);
      setIsAutoSubmitting(false);
    }
  };

  const totalPages = Math.ceil(examQuestionsResponse?.count / questionsPerPage) || 0;
  const startIndex = (currentPage - 1) * questionsPerPage;
  const endIndex = Math.min(startIndex + questionsPerPage, examQuestionsResponse?.count || 0);
  const currentQuestions = questions?.slice(startIndex, endIndex) || [];

  // Update the question palette to check answers
  const isQuestionAnswered = (questionIndex: number) => {
    const questionId = questions[questionIndex]?.id;
    const currentAnswer = answers?.find((answer) => answer?.questionId === questionId);
    return currentAnswer?.answerIndex !== null && currentAnswer?.answerIndex !== undefined;
  };

  // Add new function to check if an option is selected
  const isOptionSelected = (questionIndex: number, optionIndex: number) => {
    const questionId = questions[questionIndex]?.id;
    const currentAnswer = answers?.find((answer) => answer?.questionId === questionId);
    return currentAnswer?.answerIndex === optionIndex;
  };

  // Helper to format seconds as mm:ss
  function formatSecondsToMMSS(seconds: number) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")} min`;
  }

  // Calculate average time per question (planned)
  const avgTimePerQuestion = questions.length > 0 ? Math.round(TOTAL_TIME_IN_SECONDS / questions.length) : 0;

  if (showLoading) {
    return <ClassTestLoadingTransition onComplete={handleLoadingComplete} />;
  }

  if (!testStarted || !questions || questions.length === 0) navigate("/exam-live");

  if (!examId) {
    navigate(-1);
  }



  return (
    <div className={`min-h-screen ${darkMode ? "bg-gray-900" : "bg-gray-50"} flex flex-col ${getFontSizeClass()}`}>
      {/* Enhanced Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-white"} border-b px-6 py-3 shadow-sm`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h1 className={`text-lg font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>Live Exam</h1>
              <div className="flex items-center gap-4 text-sm">
                <span className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-brand-primary" />
                  <span className={`font-medium ${darkMode ? "text-gray-300" : "text-gray-700"}`}>
                    {Math.round((stats.answered / questions.length) * 100)}% Complete
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Stats Button */}
            <button
              onClick={() => setShowQuickStats(!showQuickStats)}
              className={`rounded-lg p-2 transition-colors ${
                showQuickStats ? "bg-brand-primary text-white" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
              }`}
              title="Quick Stats"
            >
              <BarChart3 className="h-5 w-5" />
            </button>

            {/* Timer with Animation */}
            <motion.div
              animate={{ scale: timeLeft < 300 ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: timeLeft < 300 ? Infinity : 0, duration: 1 }}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 font-medium ${
                timeLeft < 300
                  ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  : "bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20"
              }`}
            >
              <Timer className="h-5 w-5" />
              <span className="font-mono">{formatTime(timeLeft)}</span>
            </motion.div>

            {/* Auto-submission indicator */}
            {isAutoSubmitting && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 rounded-lg bg-red-100 px-3 py-2 text-red-700 dark:bg-red-900/30 dark:text-red-400"
              >
                <RefreshCw className="h-4 w-4 animate-spin" />
                <span className="text-sm font-medium">Auto-submitting exam...</span>
              </motion.div>
            )}

            <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1 dark:bg-gray-700">
              {/* Comment out isPaused state
              <button
                onClick={() => setIsPaused(!isPaused)}
                className={`p-2 rounded transition-colors ${isPaused ? 'bg-white dark:bg-gray-600 shadow-sm' : ''}`}
                title={isPaused ? "Resume Test" : "Pause Test"}
              >
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              */}

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`rounded p-2 transition-colors ${soundEnabled ? "bg-white shadow-sm dark:bg-gray-600" : ""}`}
                title="Toggle Sound"
              >
                {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                onClick={toggleFullscreen}
                className="rounded p-2 transition-colors hover:bg-white dark:hover:bg-gray-600"
                title="Toggle Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="rounded p-2 transition-colors hover:bg-white dark:hover:bg-gray-600"
                title="Toggle Dark Mode"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowCalculator(!showCalculator)}
                className={`rounded-lg p-2 transition-colors ${
                  showCalculator ? "bg-brand-primary text-white" : darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
                }`}
                title="Calculator"
              >
                <Calculator className="h-5 w-5" />
              </button>

              <button
                onClick={() => setShowShortcuts(!showShortcuts)}
                className={`rounded-lg p-2 transition-colors ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                title="Keyboard Shortcuts"
              >
                <Keyboard className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative flex flex-1">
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
                  <span className="text-gray-600 dark:text-gray-400">Answered</span>
                  <span className="font-medium">
                    {stats.answered}/{questions.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Marked</span>
                  <span className="font-medium text-yellow-600">{stats.marked}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Time/Question</span>
                  <span className="font-medium">{questions.length > 0 ? formatSecondsToMMSS(avgTimePerQuestion) : "--"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Time Left</span>
                  <span className="font-medium text-red-600">{formatTime(timeLeft)}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question Area */}
        <div className="flex-1 p-6">
          <div className="mx-auto max-w-4xl">
            {/* AI Hint Button */}
            {/* {!showAIHint && (
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setShowAIHint(true)}
                className="mb-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Lightbulb className="w-4 h-4" />
                Get AI Hint
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">-5 points</span>
              </motion.button>
            )} */}

            {/* AI Hint Display */}
            {/* <AnimatePresence>
              {showAIHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700"
                >
                  <div className="flex items-start gap-3">
                    <Brain className="w-5 h-5 text-purple-600 mt-0.5" />
                    <div>
                      <p className="text-sm text-purple-800 dark:text-purple-300">
                        <strong>Hint:</strong> Focus on the key terms in this question. Consider the historical context and chronological order of events.
                      </p>
                      <button
                        onClick={() => setShowAIHint(false)}
                        className="text-xs text-purple-600 hover:text-purple-700 mt-2"
                      >
                        Hide hint
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence> */}

            {/* Question Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`${darkMode ? "bg-gray-800" : "bg-white"} mb-6 rounded-2xl p-6 shadow-sm`}
            >
              {/* Question Timer Display */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 flex items-center justify-between rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-violet-50 p-4 dark:border-purple-700 dark:from-purple-900/20 dark:to-violet-900/20"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-800">
                    <Timer className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-purple-900 dark:text-purple-300">Time on this question</p>
                    <motion.p
                      key={getQuestionTimeSpent(questions[currentQuestion]?.id)}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      className="font-mono text-2xl font-bold text-purple-600 dark:text-purple-400"
                    >
                      {formatTime(getQuestionTimeSpent(questions[currentQuestion]?.id))}
                    </motion.p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-sm text-purple-700 dark:text-purple-400">Avg: {formatTime(avgTimePerQuestion)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    {getQuestionTimeSpent(questions[currentQuestion]?.id) > avgTimePerQuestion * 1.5 ? (
                      <>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-red-500"></div>
                        <span className="text-xs font-medium text-red-600 dark:text-red-400">Consider moving on</span>
                      </>
                    ) : getQuestionTimeSpent(questions[currentQuestion]?.id) > avgTimePerQuestion ? (
                      <>
                        <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-500"></div>
                        <span className="text-xs font-medium text-yellow-600 dark:text-yellow-400">Above average</span>
                      </>
                    ) : (
                      <>
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <span className="text-xs font-medium text-green-600 dark:text-green-400">On track</span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>

              <div className="mb-6">
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                        questions[currentQuestion]?.subject?.name ? "bg-[#094d88]/10 text-[#094d88]" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {questions[currentQuestion]?.subject?.name || "General"}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                      {questions[currentQuestion]?.topic?.name || "Topic"}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                      {questions[currentQuestion]?.difficult_level || "Medium"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setFontSize(fontSize === "small" ? "medium" : fontSize === "medium" ? "large" : "small")}
                      className={`rounded-lg p-1.5 transition-colors ${darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"}`}
                      title="Change Font Size"
                    >
                      <Settings className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h2 className={`text-lg font-medium ${darkMode ? "text-white" : "text-gray-900"} ${getFontSizeClass()}`}>
                  {questions[currentQuestion]?.question}
                </h2>
                {questions[currentQuestion]?.image && (
                  <img src={questions[currentQuestion].image} alt="Question" className="mt-4 max-w-full rounded-lg" />
                )}
              </div>

              {/* Options */}
              <div className="space-y-3">
                {questions[currentQuestion]?.options.map((option, index) => (
                  <motion.label
                    key={index}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`block cursor-pointer rounded-xl border-2 p-4 transition-all ${
                      isOptionSelected(currentQuestion, index)
                        ? darkMode
                          ? "border-brand-primary bg-brand-primary/20"
                          : "border-brand-primary bg-brand-primary/5"
                        : darkMode
                          ? "border-gray-600 bg-gray-700/50 hover:border-gray-500"
                          : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      checked={isOptionSelected(currentQuestion, index)}
                      onChange={() => handleAnswer(index)}
                      disabled={isAutoSubmitting}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{
                          scale: isOptionSelected(currentQuestion, index) ? [1, 1.2, 1] : 1
                        }}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                          isOptionSelected(currentQuestion, index)
                            ? "border-brand-primary bg-brand-primary"
                            : darkMode
                              ? "border-gray-500"
                              : "border-gray-300"
                        }`}
                      >
                        {isOptionSelected(currentQuestion, index) && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-2 w-2 rounded-full bg-white" />
                        )}
                      </motion.div>
                      <span className={`flex-1 ${darkMode ? "text-gray-200" : "text-gray-700"} ${getFontSizeClass()}`}>{option}</span>
                      <span
                        className={`rounded px-2 py-1 text-xs font-medium ${
                          darkMode ? "bg-gray-700 text-gray-400" : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                    </div>
                  </motion.label>
                ))}
              </div>

              {/* Confidence Level Selector */}
              {/* {isQuestionAnswered(currentQuestion) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                >
                  <p className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    How confident are you about this answer?
                  </p>
                  <div className="flex gap-2">
                    {(['low', 'medium', 'high'] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => setConfidenceLevel(level)}
                        className={`flex-1 px-3 py-2 rounded-lg font-medium text-sm transition-all ${confidenceLevel === level
                          ? level === 'low'
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            : level === 'medium'
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                              : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : darkMode
                            ? 'bg-gray-600 text-gray-300 hover:bg-gray-500'
                            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                          }`}
                      >
                        {level === 'low' ? '😟 Not Sure' : level === 'medium' ? '🤔 Fairly Sure' : '😊 Very Sure'}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )} */}
            </motion.div>

            {/* Enhanced Action Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                {/* <button
                  className="px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 bg-gray-100 text-gray-700 hover:bg-gray-200"
                >
                  <Bookmark className="w-4 h-4" />
                  Mark for Review
                </button> */}

                <button
                  onClick={() => {
                    const questionId = questions[currentQuestion].id;
                    const newAnswers = answers.filter((a: any) => a.questionId !== questionId);
                    dispatch(setLiveExamAnswers(newAnswers));
                  }}
                  className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-200"
                  disabled={!isQuestionAnswered(currentQuestion)}
                >
                  <RotateCcw className="h-4 w-4" />
                  Clear Response
                </button>
              </div>

              <div className="flex gap-3">
                                  <button
                    onClick={() => {
                      if (currentQuestion > 0) {
                        dispatch(setLiveExamCurrentQuestion(currentQuestion - 1));
                      }
                    }}
                    disabled={currentQuestion === 0 || isAutoSubmitting}
                    className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                {currentQuestion < questions.length - 1 ? (
                  <button
                    onClick={() => {
                      if (currentQuestion < questions.length - 1) {
                        dispatch(setLiveExamCurrentQuestion(currentQuestion + 1));
                      }
                    }}
                    disabled={isAutoSubmitting}
                    className="flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-2 font-medium text-white transition-colors hover:bg-brand-secondary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Save & Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={isLiveExamSubmitLoading || isAutoSubmitting}
                    className="flex items-center gap-2 rounded-lg bg-green-600 px-6 py-2 font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    Submit Test
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Question Palette */}
        {showQuestionPalette && (
          <div className="w-80 overflow-y-auto border-l border-gray-200 bg-white p-6">
            <div className="mb-6">
              <h3 className="mb-4 font-semibold text-gray-900">Question Palette</h3>

              {/* Legend */}
              <div className="mb-4 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-green-500"></div>
                  <span>Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-gray-200"></div>
                  <span>Not Answered</span>
                </div>
                {/* <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-500 rounded"></div>
                  <span>Marked</span>
                </div> */}
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded bg-brand-secondary"></div>
                  <span>Current</span>
                </div>
              </div>

              {/* Stats */}
              <div className="mb-4 space-y-2 rounded-lg bg-gray-50 p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Answered</span>
                  <span className="font-medium">{stats.answered}</span>
                </div>
                {/* <div className="flex justify-between">
                  <span className="text-gray-600">Marked for Review</span>
                  <span className="font-medium">{stats.marked}</span>
                </div> */}
                <div className="flex justify-between">
                  <span className="text-gray-600">Not Visited</span>
                  <span className="font-medium">{stats.notVisited}</span>
                </div>
                <div className="mt-2 border-t pt-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Current Question</span>
                    <span className="font-mono font-medium text-purple-600">
                      {formatTime(getQuestionTimeSpent(questions[currentQuestion]?.id))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg per Question</span>
                    <span className="font-medium">{formatTime(avgTimePerQuestion)}</span>
                  </div>
                </div>
              </div>

              {/* Question Grid */}
              <div className="grid grid-cols-5 gap-2">
                {questions.map((question, index) => {
                  const isAnswered = isQuestionAnswered(index);
                  const isCurrent = index === currentQuestion;
                  const timeSpent = getQuestionTimeSpent(question.id);

                  return (
                    <button
                      key={question.id}
                      onClick={() => dispatch(setLiveExamCurrentQuestion(index))}
                      disabled={isAutoSubmitting}
                      className={`relative aspect-square w-full rounded-lg text-sm font-medium transition-all ${
                        isCurrent
                          ? "scale-105 bg-brand-primary text-white shadow-lg"
                          : isAnswered
                            ? "bg-green-500 text-white hover:bg-green-600"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      } group hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50`}
                      title={`Question ${index + 1} - Time spent: ${formatTime(timeSpent)}\nAverage: ${formatTime(avgTimePerQuestion)}\nStatus: ${timeSpent > avgTimePerQuestion * 1.5 ? "Too slow" : timeSpent > avgTimePerQuestion ? "Above average" : "On track"}`}
                    >
                      <span className="relative z-10">{index + 1}</span>
                      {timeSpent > 0 && (
                        <div
                          className={`absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full px-1 py-0.5 font-mono text-[8px] ${
                            timeSpent > avgTimePerQuestion * 1.5
                              ? "bg-red-500 text-white"
                              : timeSpent > avgTimePerQuestion
                                ? "bg-yellow-500 text-white"
                                : "bg-green-500 text-white"
                          }`}
                        >
                          {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, "0")}
                        </div>
                      )}
                      {timeSpent > avgTimePerQuestion * 1.5 && (
                        <div className="absolute -right-1 -top-1 h-3 w-3 animate-pulse rounded-full border-2 border-white bg-red-500"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={isLiveExamSubmitLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-medium text-white transition-colors hover:bg-green-700"
            >
              <Send className="h-5 w-5" />
              Submit Test
            </button>
          </div>
        )}
      </div>

      {/* Calculator Modal */}
      <AnimatePresence>
        {showCalculator && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-4 right-4 z-50 rounded-xl bg-white p-4 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-medium">Calculator</h4>
              <button onClick={() => setShowCalculator(false)} className="rounded p-1 hover:bg-gray-100">
                <XCircle className="h-4 w-4" />
              </button>
            </div>
            <div className="mb-3 rounded bg-gray-100 p-3 text-right font-mono text-lg">{calculatorValue}</div>
            <div className="grid grid-cols-4 gap-2">
              {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+", "C"].map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleCalculatorInput(btn)}
                  className={`rounded p-3 font-medium transition-colors ${
                    btn === "C"
                      ? "col-span-4 bg-red-100 text-red-700 hover:bg-red-200"
                      : btn === "="
                        ? "bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20"
                        : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Modal */}
      <AnimatePresence>
        {showShortcuts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            onClick={() => setShowShortcuts(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-md rounded-xl bg-white p-6 dark:bg-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Keyboard Shortcuts</h3>
                <button onClick={() => setShowShortcuts(false)} className="rounded p-1 hover:bg-gray-100 dark:hover:bg-gray-700">
                  <XCircle className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between border-b py-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Navigate Previous</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">← Arrow</kbd>
                </div>
                <div className="flex items-center justify-between border-b py-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Navigate Next</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">→ Arrow</kbd>
                </div>
                <div className="flex items-center justify-between border-b py-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Select Option</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">1-4</kbd>
                </div>
                <div className="flex items-center justify-between border-b py-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Mark for Review</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">Ctrl/⌘ + M</kbd>
                </div>
                <div className="flex items-center justify-between border-b py-2 dark:border-gray-700">
                  <span className="text-gray-600 dark:text-gray-400">Calculator</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">Ctrl/⌘ + C</kbd>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 dark:text-gray-400">Fullscreen</span>
                  <kbd className="rounded bg-gray-100 px-2 py-1 font-mono text-xs dark:bg-gray-700">Ctrl/⌘ + F</kbd>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Consent Modal */}
      {showConsentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-2xl rounded-lg bg-white p-6 shadow-xl">
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Disclaimer & Consent</h3>
            <div className="mb-6 space-y-4 text-gray-600">
              <p>
                By clicking Submit, I confirm that I have completed this exam independently and to the best of my ability. I understand that
                any form of cheating, impersonation, or plagiarism may result in disqualification or disciplinary action.
              </p>
              <p>
                I also consent to the collection and processing of my responses and exam activity for the purposes of evaluation,
                verification, and academic integrity.
              </p>
            </div>
            <div className="flex justify-end gap-4">
              <button
                onClick={() => setShowConsentModal(false)}
                className="rounded-lg border-2 border-gray-200 px-6 py-2 hover:border-[#10ac8b]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConsentModal(false);
                  handleConfirmSubmit();
                }}
                disabled={isLiveExamSubmitLoading}
                className="rounded-lg bg-[#094d88] px-6 py-2 text-white hover:bg-[#10ac8b] disabled:opacity-50 disabled:hover:bg-[#094d88]"
              >
                {isLiveExamSubmitLoading ? "Submitting..." : "Confirm & Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showTimesUpModal && (
        <TimesUpModal
          handleClose={() => setShowTimesUpModal(false)}
          afterSuccess={async () => {
            try {
              console.log("TimesUpModal afterSuccess called - starting auto-submission");
              await handleConfirmSubmit();
            } catch (error) {
              console.error("Error during auto-submission:", error);
              // Force submission even if there's an error
              if (!isExamSubmitted) {
                try {
                  console.log("Retrying auto-submission...");
                  await handleConfirmSubmit();
                } catch (retryError) {
                  console.error("Retry submission failed:", retryError);
                  toasts.error("Failed to submit exam automatically. Please contact support.");
                }
              }
            }
          }}
        />
      )}

      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-yellow-500" />
              <h3 className="text-xl font-semibold text-gray-900">Submit Test?</h3>
            </div>
            <p className="mb-4 text-gray-700">Are you sure you want to submit the test? You cannot change your answers after submission.</p>
            <div className="mb-6 rounded-lg bg-gray-50 p-4">
              <div className="mb-2 flex justify-between text-sm font-medium">
                <span>Total Questions</span>
                <span>{questions.length}</span>
              </div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-green-600">Answered</span>
                <span>{stats.answered}</span>
              </div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-yellow-600">Marked for Review</span>
                <span>{stats.marked}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Not Answered</span>
                <span>{stats.notVisited}</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="flex-1 rounded-lg border-2 border-gray-200 px-6 py-2 hover:border-brand-primary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowSubmitModal(false);
                  setShowConsentModal(true);
                }}
                className="flex-1 rounded-lg bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700"
              >
                Confirm Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Result Modal */}
      {showResultModal && examResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="mb-4 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Exam Completed!</h2>
            </div>

            {/* Only the two essential data points */}
            <div className="mb-6 space-y-3">
              <div className="flex justify-between items-center rounded-lg bg-gray-50 p-3">
                <span className="text-gray-600">Obtained Score:</span>
                <span className="font-bold text-blue-600">{examResult?.obtainedScore || 0}</span>
              </div>
              
              <div className="flex justify-between items-center rounded-lg bg-gray-50 p-3">
                <span className="text-gray-600">Total Marks:</span>
                <span className="font-bold text-green-600">{examResult?.examTotalMarks || 0}</span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => {
                setShowResultModal(false);
                dispatch(resetLiveExam());
                navigate("/exam-live");
              }}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Back to Exams
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
