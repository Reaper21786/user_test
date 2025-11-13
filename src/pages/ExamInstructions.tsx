import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Clock, FileText, AlertCircle, CheckCircle, ArrowRight } from "lucide-react";
import { DashboardLayout } from "@/layouts/DashboardLayout";
import { useDispatch } from "react-redux";
import { setLiveExamStartTime } from "@/redux/Slices/userData";

export function ExamInstructions() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { examId, examDate, startTime, endTime, examName, examType, totalQuestions, totalMarks, duration } = state || {};

  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [canStartExam, setCanStartExam] = useState(false);

  useEffect(() => {
    // Check if any required state values are missing
    if (!examId || !examDate || !startTime || !endTime || !examName || !examType || !totalQuestions || !totalMarks || !duration) {
      navigate("/exam-live");
      return;
    }
  }, [examId, examDate, startTime, endTime, examName, examType, totalQuestions, totalMarks, duration, navigate]);

  useEffect(() => {
    if (!examDate || !startTime) return;

    const examDateObj = new Date(examDate);
    const [hours, minutes] = startTime.split(":").map(Number);
    const startTimeObj = new Date(examDateObj);
    startTimeObj.setHours(hours, minutes, 0, 0);

    const updateCountdown = () => {
      const now = Date.now();
      const diff = startTimeObj.getTime() - now;

      setTimeLeft(Math.max(0, Math.floor(diff / 1000)));
      setCanStartExam(diff <= 0);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [examDate, startTime]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartExam = () => {
    dispatch(setLiveExamStartTime(new Date().toISOString()));
    navigate("/test2", { state: { examId, examDate, endTime, startTime } });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-8 p-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">{examName}</h1>
          <p className="mt-2 text-gray-600">Please read all instructions carefully before starting the exam</p>
        </div>

        {/* Countdown Timer */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex items-center justify-center gap-4">
            {!canStartExam ? (
              <>
                <Clock className="h-8 w-8 text-[#094d88]" />
                <div className="text-center">
                  <div className="text-sm text-gray-600">Time Until Exam Starts</div>
                  <div className="text-3xl font-bold text-[#094d88]">{formatTime(timeLeft)}</div>
                  <p className="mt-2 text-sm text-red-500">Please wait until the exam starts</p>
                </div>
              </>
            ) : (
              <div className="text-center">
                <Button onClick={handleStartExam} className="flex items-center gap-2" variant="default" size="lg">
                  <FileText className="h-4 w-4" />
                  <span>Start Exam</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Exam Information */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Exam Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Exam Type</div>
                  <div className="font-medium">{examType}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Duration</div>
                  <div className="font-medium">{duration} minutes</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Total Questions</div>
                  <div className="font-medium">{totalQuestions}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500">Total Marks</div>
                  <div className="font-medium">{totalMarks}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Instructions</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-1 h-5 w-5 text-yellow-500" />
                <div>
                  <div className="font-medium text-gray-900">General Instructions</div>
                  <ul className="mt-2 list-inside list-disc space-y-2 text-sm text-gray-600">
                    <li>Read all questions carefully before answering</li>
                    <li>You cannot leave the exam page once started</li>
                    <li>Do not refresh the page during the exam</li>
                    <li>Submit your answers before the time expires</li>
                  </ul>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="mt-1 h-5 w-5 text-green-500" />
                <div>
                  <div className="font-medium text-gray-900">Technical Requirements</div>
                  <ul className="mt-2 list-inside list-disc space-y-2 text-sm text-gray-600">
                    <li>Stable internet connection required</li>
                    <li>Do not switch browser tabs</li>
                    <li>Keep your device charged</li>
                    <li>Use a quiet environment</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
