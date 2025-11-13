import { useEffect, useState } from "react";
import { Brain, Sparkles } from "lucide-react";
import { useExamQuestionGetQuery } from "../redux/apiService/examApisService";

interface TestLoadingTransitionProps {
  onComplete: () => void;
}

export function TestLoadingTransition({ onComplete }: TestLoadingTransitionProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const { isSuccess } = useExamQuestionGetQuery({});

  const steps = [
    "Analyzing your goals and preferences...",
    "Generating personalized questions...",
    "Calibrating difficulty levels...",
    "Preparing your assessment..."
  ];

  useEffect(() => {
    const duration = 3000; // 3 seconds total
    const interval = 30; // Update every 30ms
    const incrementPerStep = (100 * interval) / duration;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (isSuccess) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }

        const newProgress = prev + incrementPerStep;
        if (newProgress >= 90) {
          return 90;
        }
        return newProgress;
      });
    }, interval);

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, duration / steps.length);

    return () => {
      clearInterval(timer);
      clearInterval(stepTimer);
    };
  }, [onComplete, isSuccess]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#094d88]/5 to-[#10ac8b]/5 flex items-center justify-center">
      <div className="max-w-md w-full p-8">
        <div className="text-center mb-8">
          <div className="relative w-24 h-24 mx-auto mb-4">
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-12 h-12 text-[#094d88]" />
            </div>
            <div className="absolute inset-0">
              <div className="w-full h-full animate-spin-slow rounded-full border-b-2 border-[#094d88]" />
            </div>
            <div className="absolute top-0 right-0">
              <Sparkles className="w-6 h-6 text-[#10ac8b] animate-pulse" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Preparing Your Test</h2>
          <p className="text-sm text-gray-600 h-5 transition-all">{steps[currentStep]}</p>
        </div>

        <div className="w-full bg-white rounded-full h-2 mb-4">
          <div
            className="h-full bg-gradient-to-r from-[#094d88] to-[#10ac8b] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex justify-between text-sm text-gray-500">
          <span>Generating</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
