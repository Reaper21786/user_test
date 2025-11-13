import { useEffect, useState } from "react";
import { Brain, PieChart as ChartPie, Target, Activity, Sparkles } from "lucide-react";

interface ResultsLoadingTransitionProps {
  onComplete: () => void;
}

export function ResultsLoadingTransition({ onComplete }: ResultsLoadingTransitionProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [dataPoints, setDataPoints] = useState<number[]>([]);

  const steps = [
    "Analyzing test responses...",
    "Calculating VARK profile...",
    "Processing PASCO metrics...",
    "Evaluating subject performance...",
    "Generating insights...",
    "Preparing recommendations..."
  ];

  useEffect(() => {
    const duration = 3000;
    const interval = 30;
    const incrementPerStep = (100 * interval) / duration;

    setDataPoints(Array.from({ length: 20 }, () => Math.random() * 100));

    const timer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + incrementPerStep;
        if (newProgress >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return newProgress;
      });

      setDataPoints((prev) => [...prev.slice(1), Math.random() * 100]);
    }, interval);

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, duration / steps.length);

    return () => {
      clearInterval(timer);
      clearInterval(stepTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#094d88] to-[#10ac8b]">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-0 top-0 h-full w-full">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-float rounded-full bg-white opacity-20"
              style={{
                width: Math.random() * 4 + "px",
                height: Math.random() * 4 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
                animationDelay: Math.random() * 5 + "s",
                animationDuration: Math.random() * 3 + 3 + "s"
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-2xl p-8">
        <div className="mb-12 text-center">
          {/* Analysis Animation */}
          <div className="relative mx-auto mb-8 h-48 w-48">
            {/* Main Circle */}
            <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-white/30">
              {/* Scanning Line */}
              <div
                className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
                style={{
                  top: `${progress % 100}%`,
                  boxShadow: "0 0 20px rgba(16, 172, 139, 0.8)"
                }}
              />

              {/* Grid Pattern */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                  linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, 0.1) 25%, rgba(255, 255, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 0.1) 75%, rgba(255, 255, 255, 0.1) 76%, transparent 77%, transparent),
                  linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, 0.1) 25%, rgba(255, 255, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 0.1) 75%, rgba(255, 255, 255, 0.1) 76%, transparent 77%, transparent)
                `,
                  backgroundSize: "30px 30px"
                }}
              />

              {/* Animated Icons */}
              <div className="absolute inset-0 animate-spin-slow">
                <Brain className="absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 text-white" />
                <ChartPie className="absolute bottom-0 left-1/2 h-6 w-6 -translate-x-1/2 text-white" />
                <Target className="absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2 text-white" />
                <Activity className="absolute right-0 top-1/2 h-6 w-6 -translate-y-1/2 text-white" />
              </div>

              {/* Data Points */}
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute h-2 w-2 animate-pulse rounded-full bg-white"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    boxShadow: "0 0 10px rgba(255, 255, 255, 0.6)"
                  }}
                />
              ))}
            </div>

            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                <Sparkles className="h-8 w-8 text-white" />
              </div>
            </div>
          </div>

          <h2 className="mb-3 text-2xl font-bold tracking-wider text-white">Analyzing Results</h2>
          <p className="h-6 text-lg text-white/80 transition-all">{steps[currentStep]}</p>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="mb-6 h-3 w-full overflow-hidden rounded-full bg-black/20 backdrop-blur-sm">
            <div className="relative h-full overflow-hidden rounded-full transition-all duration-300" style={{ width: `${progress}%` }}>
              <div className="animate-gradient absolute inset-0 bg-gradient-to-r from-[#094d88] via-[#10ac8b] to-[#094d88]" />
              <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
            </div>
          </div>

          {/* Data Visualization */}
          <div className="absolute -top-6 left-0 flex h-4 w-full items-end justify-between px-1">
            {dataPoints.map((point, i) => (
              <div key={i} className="w-0.5 bg-white/30 transition-all duration-300" style={{ height: `${point}%` }} />
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-8 flex items-center justify-between text-sm">
          <span className="font-mono text-white/80">ANALYZING PERFORMANCE</span>
          <span className="font-mono text-white/80">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
