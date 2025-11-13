import { CheckCircle, Clock, AlertCircle, RefreshCw, Timer, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { TestLoadingTransition } from "../components/TestLoadingTransition";
import { useExamQuestionGetQuery, useExamSubmitMutation } from "../redux/apiService/examApisService";
import { setUserExamResult } from "../redux/Slices/userData";
import { setUserStatus } from "../redux/Slices/userPersist";
import type { Question } from "../utils/questionBank";
import { toasts } from "../utils/Toast";

type ConfidenceLevel = "not_at_all" | "slightly" | "moderately" | "very" | "extremely" | null;

const TOTAL_TIME_IN_SECONDS = 30 * 60 ; // 30 minutes * 60 seconds
export function TestPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [confidenceLevels, setConfidenceLevels] = useState<ConfidenceLevel[]>([]);
  const { data: questionsData, error, isLoading, refetch } = useExamQuestionGetQuery({});

  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME_IN_SECONDS);
  const [endTime, setEndTime] = useState<number | null>(null);

  const [showLoading, setShowLoading] = useState(true);
  const [startTime, setStartTime] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const [examSubmit, { isLoading: isSubmitting }] = useExamSubmitMutation();
  
  // Auto-submission states
  const [isAutoSubmitting, setIsAutoSubmitting] = useState(false);
  const [showTimesUpModal, setShowTimesUpModal] = useState(false);
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);

  // Add a more precise timer calculation
  useEffect(() => {
    if (!showLoading && endTime && !isExamSubmitted) {
      const updateTimer = () => {
        const now = Date.now();
        const remaining = Math.max(0, Math.floor((endTime - now) / 1000));
        setTimeLeft(remaining);
        
        if (remaining <= 0) {
          setIsAutoSubmitting(true);
          setIsExamSubmitted(true);
          toasts.error("⏰ TIME'S UP! Your exam will be automatically submitted now.");
          handleSubmit();
          return;
        }
        
        // Schedule next update
        timerRef.current = setTimeout(updateTimer, 1000);
      };
      
      updateTimer();
      
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }
  }, [showLoading, endTime, isExamSubmitted]);

  const handleLoadingComplete = () => {
    const { questions } = questionsData || {};
    setQuestions(questions || []);
    setAnswers(new Array(questions?.length || 0).fill(null));
    setConfidenceLevels(new Array(questions?.length || 0).fill(null));
    // Set start and end time based on duration (in seconds)
    const now = Date.now();
    setStartTime(now);
    const duration = (3) * 60 * 1000; // ms
    setEndTime(now + duration);
    setTimeLeft(Math.floor(duration / 1000));
    setShowLoading(false);
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const handleConfidenceLevel = (level: ConfidenceLevel) => {
    const newConfidenceLevels = [...confidenceLevels];
    newConfidenceLevels[currentQuestion] = level;
    setConfidenceLevels(newConfidenceLevels);
  };

  // type ConfidenceLevel = "not_at_all" | "slightly" | "moderately" | "very" | "extremely" | null;
  const handleSubmit = async () => {
    if (isSubmitting || isExamSubmitted) return; // Prevent multiple submissions
    
    try {
      const updatedConfidenceLevels = confidenceLevels.map((level) => {
        if (!level) return null;
        if (level === "not_at_all") return 0;
        if (level === "slightly") return 25;
        if (level === "moderately") return 50;
        if (level === "very") return 75;
        if (level === "extremely") return 100;
      });

      const submitTimestamp = Date.now();
      // Calculate actual time used: full duration for auto-submission, actual time for manual submission
      const actualTimeUsed = startTime ? Math.floor((submitTimestamp - startTime) / 1000) : 0;
      const fullDuration = (questionsData?.duration ?? 30) * 60; // Convert minutes to seconds
      const timeUsed = isAutoSubmitting ? fullDuration : actualTimeUsed;
      
      const testData = {
        answers,
        confidenceLevels: updatedConfidenceLevels,
        timeUsed: timeUsed,
        submitTime: new Date(submitTimestamp).toISOString(),
        startTime: startTime ? new Date(startTime).toISOString() : null,
        endTime: new Date(submitTimestamp).toISOString(),
        paper: questionsData?.paperId
      };
      
      console.log("Submitting exam with data:", testData);
      const { data: response } = await examSubmit(testData);
      
      if (!response?.error) {
        // Reset auto-submission state
        setIsAutoSubmitting(false);
        
        dispatch(setUserStatus("COMPLETED"));
        dispatch(
          setUserExamResult({
            resultData: response?.data,
            questions: questionsData?.questions,
            testData: { ...testData, questions: questionsData?.questions }
          })
        );
        navigate("/results");
      }
    } catch (error) {
      console.error("Error submitting test:", error);
      setIsAutoSubmitting(false);
      toasts.error("Failed to submit exam. Please try again.");
    }
  };

  const currentSection = questionsData?.questions[currentQuestion]?.section;

  const confidenceOptions: { value: ConfidenceLevel; label: string }[] = [
    { value: "not_at_all", label: "Not at all" },
    { value: "slightly", label: "Slightly" },
    { value: "moderately", label: "Moderately" },
    { value: "very", label: "Very" },
    { value: "extremely", label: "Extremely" }
  ];

  // Check if current section is complete
  const isCurrentQuestionAnswered = answers[currentQuestion] !== null;

  // Handle error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Failed to Load Questions</h2>
            <p className="mb-6 text-sm text-gray-600">{"Failed to generate assessment. Please contact support."}</p>

            <div className="space-y-3">
              <button
                onClick={() => refetch()}
                disabled={isLoading}
                className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-white transition-colors ${
                  isLoading ? "cursor-not-allowed bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                <RefreshCw className="h-4 w-4 animate-spin" />
                Retrying...
              </button>

              <button
                onClick={() => navigate("/dashboard")}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors hover:bg-gray-50"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Show loading state while fetching questions
  // if (isLoading || !questionsData) {
  //   return (
  //     <div className="flex min-h-screen items-center justify-center bg-gray-50">
  //       <div className="text-center">
  //         <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
  //           <RefreshCw className="h-8 w-8 animate-spin text-blue-600" />
  //         </div>
  //         <h2 className="text-xl font-semibold text-gray-900">Loading Questions...</h2>
  //         <p className="text-sm text-gray-600">Please wait while we prepare your exam</p>
  //       </div>
  //     </div>
  //   );
  // }

  if (showLoading) {
    return <TestLoadingTransition onComplete={handleLoadingComplete} />;
  }

  if (questions.length === 0) return null;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Auto-submission indicator */}
      {isAutoSubmitting && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-red-600 text-white px-4 py-3 text-center font-medium">
          <div className="flex items-center justify-center gap-2">
            <RefreshCw className="h-4 w-4 animate-spin" />
            <span>Auto-submitting your exam...</span>
          </div>
        </div>
      )}
      
      {/* Sidebar */}
      <div className="hidden w-80 flex-col bg-[#094d88] p-6 text-white lg:flex">
        <div className="mb-8 flex items-center gap-3 text-xl font-semibold">
          <img src="/Logo.png" alt="Edgeup Logo" className="h-12 object-contain" />
        </div>

        {/* Timer */}
        <div className={`mb-6 rounded-xl p-4 ${timeLeft === 0 ? 'bg-red-600/20' : 'bg-[#094d88]/20'}`}>
          <div className="mb-2 flex items-center gap-2">
            <Clock size={20} />
            <span>{timeLeft === 0 ? 'Time Expired' : 'Time Remaining'}</span>
          </div>
          <div className={`text-3xl font-bold ${timeLeft === 0 ? 'text-red-400' : ''}`}>
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
          </div>
          {timeLeft === 0 && (
            <div className="mt-2 text-sm text-red-300">
              Auto-submitting...
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="rounded-xl bg-[#094d88]/20 p-4">
          <div className="mb-4">
            <div className="mb-1 text-sm opacity-90">Questions Completed</div>
            <div className="text-xl font-semibold">
              {answers.filter((a) => a !== null).length}/{questions.length}
            </div>
          </div>
          <div>
            <div className="mb-1 text-sm opacity-90">Current Section</div>
            <div className="text-xl font-semibold">{currentSection}</div>
          </div>
        </div>

        {/* Question Palette */}
        <div className="mt-auto">
          <h3 className="mb-4 font-semibold">Question Palette</h3>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                disabled={isAutoSubmitting}
                className={`flex aspect-square items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  currentQuestion === index
                    ? "bg-white text-indigo-600"
                    : answers[index] !== null
                      ? "bg-green-500 text-white" // ✅ Green background for answered questions
                      : "bg-[#094d88]/20" // Default background for unanswered
                } ${isAutoSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="mx-auto max-w-3xl">
          {/* Question Card */}
          <div className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="border-b border-gray-100 p-6">
              <div className="mb-6 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-sm font-medium text-indigo-600">
                  {currentSection}
                </span>
                <span>Question {currentQuestion + 1}</span>
              </div>
              <p className="text-lg">{questions[currentQuestion].text}</p>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isAutoSubmitting}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 transition-all ${answers[currentQuestion] === index ? "border-[#094d88] bg-[#094d88]/5" : "border-gray-200 hover:border-[#10ac8b]"} ${isAutoSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 ${answers[currentQuestion] === index ? "border-[#094d88] text-[#094d88]" : "border-gray-300"}`}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span className="flex-1 text-left">{option}</span>
                    {answers[currentQuestion] === index && <CheckCircle className="text-[#094d88]" size={20} />}
                  </button>
                ))}
              </div>

              {/* Confidence Level Selection */}
              {answers[currentQuestion] !== null && (
                <div className="mt-8 border-t border-gray-100 pt-6">
                  <h4 className="mb-4 text-sm font-medium text-gray-700">How confident are you with your answer?</h4>
                  <div className="grid grid-cols-5 gap-3">
                    {confidenceOptions.map(({ value, label }) => (
                      <button
                        key={value}
                        onClick={() => handleConfidenceLevel(value)}
                        disabled={isAutoSubmitting}
                        className={`rounded-lg p-2 text-sm font-medium transition-all ${
                          confidenceLevels[currentQuestion] === value
                            ? "bg-[#094d88] text-white"
                            : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                        } ${isAutoSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between gap-4 border-t border-gray-100 p-6">
              <button
                onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0 || isAutoSubmitting}
                className="rounded-lg border-2 border-gray-200 px-6 py-2 hover:border-[#10ac8b] disabled:opacity-50 disabled:hover:border-gray-200"
              >
                Previous
              </button>
              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="rounded-lg bg-[#094d88] px-6 py-2 text-white hover:bg-[#10ac8b] disabled:opacity-50"
                  disabled={isSubmitting || isAutoSubmitting}
                >
                  {isSubmitting || isAutoSubmitting ? "Submitting..." : "Submit Test"}
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}
                  disabled={isAutoSubmitting}
                  className="rounded-lg bg-[#094d88] px-6 py-2 text-white hover:bg-[#10ac8b] disabled:opacity-50"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
