import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ResultsLoadingTransition } from "../../components/ResultsLoadingTransition";
import { LessonPlanGenerationTransition } from "../../components/LessonPlanGenerationTransition";
import {
  Brain,
  Clock,
  Target,
  Award,
  TrendingUp,
  Sparkles,
  Eye,
  Headphones,
  BookOpen,
  HandMetal,
  Zap,
  Star,
  ChevronRight,
  Download,
  Share2,
  Trophy,
  Hexagon,
  Activity,
  BarChart3,
  Lightbulb,
  Gauge,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Info,
  TrendingDown,
  Users,
  Percent,
  Timer,
  BrainCircuit,
  Shield,
  BarChart2,
  PieChart,
  FileBarChart,
  GitBranch,
  Fingerprint,
  Repeat,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { useGameStore } from "../../store/useGameStore";
import { RewardPopup } from "../../components/GameElements";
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
import { Line, Radar, Doughnut, Bar, PolarArea } from "react-chartjs-2";
import confetti from "canvas-confetti";
import { useAppSelector } from "../../redux/hooks";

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

interface VARKProfile {
  visual: number;
  auditory: number;
  reading: number;
  kinesthetic: number;
}

interface Question {
  correct: number;
  section: string;
  difficulty?: string;
  topic?: string;
  timeSpent?: number;
}

interface PerformanceMetrics {
  overallScore: number;
  timeManagement: number;
  accuracy: number;
  speed: number;
  consistency: number;
  improvement: number;
}

interface AnalyticsData {
  mistakePatterns: {
    byType: Record<string, number>;
    byTopic: Record<string, { count: number; questions: any[] }>;
    commonMistakes: any[];
    confidenceMisalignment: any[];
  };
  timeAnalysis: {
    averageTimePerQuestion: number;
    fastestQuestion: number;
    slowestQuestion: number;
    rushingIndicator: boolean;
    optimalTimeUsage: number;
    timeEfficiency: number;
  };
  strengthsWeaknesses: {
    strengths: string[];
    weaknesses: string[];
    recommendations: string[];
  };
  comparativeAnalysis: {
    percentile: number;
    averageScore: number;
    yourRank: number;
    totalParticipants: number;
  };
}

type ConfidenceLevel = "not_at_all" | "slightly" | "moderately" | "very" | "extremely" | null;

export function ResultsPage() {
  const navigate = useNavigate();
  const resultData = useAppSelector((state: any) => state.userData.userExamResult?.resultData);
  const parsedData = useAppSelector((state: any) => state.userData.userExamResult?.testData);

  const [showLoading, setShowLoading] = useState(true);
  const [showLessonPlanLoading, setShowLessonPlanLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [subjectPerformance, setSubjectPerformance] = useState<any[]>([]);
  const [pascoMetrics, setPascoMetrics] = useState<any>(null);
  const [activeSection, setActiveSection] = useState("overview");
  const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  const [animatedScore, setAnimatedScore] = useState(0);
  const [selectedVarkStyle, setSelectedVarkStyle] = useState<string | null>(null);
  const [showInsights, setShowInsights] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetrics | null>(null);
  const [expandedAnalysis, setExpandedAnalysis] = useState<string | null>(null);
  const { addXP, addCoins } = useGameStore();
  const scoreRef = useRef<HTMLDivElement>(null);

  const [varkProfile, setVarkProfile] = useState<VARKProfile>({
    visual: 0,
    auditory: 0,
    reading: 0,
    kinesthetic: 0
  });

  const varkIcons = {
    visual: Eye,
    auditory: Headphones,
    reading: BookOpen,
    kinesthetic: HandMetal
  };

  const varkColors = {
    visual: { bg: "bg-blue-500", light: "bg-blue-100", text: "text-blue-600" },
    auditory: { bg: "bg-emerald-500", light: "bg-emerald-100", text: "text-emerald-600" },
    reading: { bg: "bg-amber-500", light: "bg-amber-100", text: "text-amber-600" },
    kinesthetic: { bg: "bg-purple-500", light: "bg-purple-100", text: "text-purple-600" }
  };

  const triggerConfetti = () => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        spread: 90,
        scalar: 1.2,
        shapes: ["star", "circle", "square"],
        colors: ["#094d88", "#10ac8b", "#FFD700", "#FF69B4", "#00CED1"]
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  const handleLoadingComplete = () => {
    setShowLoading(false);
    setTimeout(() => {
      setShowInsights(true);
      if (score >= 80) {
        triggerConfetti();
      }
    }, 500);
  };

  const handleLessonPlanClick = () => {
    setShowLessonPlanLoading(true);
    localStorage.setItem("varkProfile", JSON.stringify(varkProfile));
    setTimeout(() => {
      navigate("/ai-lesson-plan");
    }, 3000);
  };

  const confidenceValueMap = {
    not_at_all: 0,
    slightly: 0.25,
    moderately: 0.5,
    very: 0.75,
    extremely: 1
  };

  // Advanced Analytics Functions
  const analyzeTimeManagement = (questions: any[], answers: any[], timeUsed: number) => {
    const totalQuestions = questions.length;
    const averageTimePerQuestion = timeUsed / totalQuestions;
    const expectedTimePerQuestion = 1800 / totalQuestions; // 30 minutes total

    // Calculate time efficiency
    const timeEfficiency = Math.min(100, (expectedTimePerQuestion / averageTimePerQuestion) * 100);

    // Check for rushing patterns
    const rushingIndicator = averageTimePerQuestion < expectedTimePerQuestion * 0.5;

    // Calculate optimal time usage
    const optimalTimeUsage = Math.max(0, Math.min(100, 100 - Math.abs(timeEfficiency - 100)));

    return {
      averageTimePerQuestion,
      fastestQuestion: Math.min(...questions.map((q, i) => q.timeSpent || averageTimePerQuestion)),
      slowestQuestion: Math.max(...questions.map((q, i) => q.timeSpent || averageTimePerQuestion)),
      rushingIndicator,
      optimalTimeUsage,
      timeEfficiency
    };
  };

  const analyzeMistakePatterns = (questions: any[], answers: any[], confidence: ConfidenceLevel[]) => {
    const patterns = {
      byType: {} as Record<string, number>,
      byTopic: {} as Record<string, { count: number; questions: any[] }>,
      commonMistakes: [] as any[],
      confidenceMisalignment: [] as any[]
    };

    questions.forEach((q, idx) => {
      if (answers[idx] !== q.correct) {
        // Track by question type
        const qType = q.type || "standard";
        patterns.byType[qType] = (patterns.byType[qType] || 0) + 1;

        // Track by topic
        const topic = q.topic || q.section;
        if (!patterns.byTopic[topic]) {
          patterns.byTopic[topic] = { count: 0, questions: [] };
        }
        patterns.byTopic[topic].count++;
        patterns.byTopic[topic].questions.push({
          question: q.question,
          yourAnswer: answers[idx],
          correctAnswer: q.correct,
          confidence: confidence[idx]
        });

        // Check confidence misalignment
        if (confidence[idx] === "very" || confidence[idx] === "extremely") {
          patterns.confidenceMisalignment.push({
            question: q.question,
            confidence: confidence[idx],
            topic: topic
          });
        }
      }
    });

    // Identify common mistake patterns
    Object.entries(patterns.byType).forEach(([type, count]) => {
      if (count >= 2) {
        patterns.commonMistakes.push({
          type,
          frequency: count,
          percentage: (count / questions.length) * 100
        });
      }
    });

    return patterns;
  };




  const calculatePerformanceMetrics = (score: number, timeData: any, consistency: number) => {
    return {
      overallScore: resultData?.overall?.percentage,
      timeManagement: resultData?.overallTimeManagementScore,
      accuracy:
        resultData?.overall?.totalAttempted && resultData?.overall?.totalCorrect
          ? Number((resultData.overall.totalCorrect / resultData.overall.totalAttempted) * 100).toFixed(2)
          : 0,
      speed: resultData?.speedEfficiencyPercentage
      // consistency: consistency,
      // improvement: Math.random() * 20 + 5
    };
  };

  const generateStrengthsWeaknessesAnalysis = (pascoMetrics: any, subjectPerformance: any[], mistakePatterns: any) => {
    const strengths: string[] = [];
    const weaknesses: string[] = [];
    const recommendations: string[] = [];

    // Analyze PASCO strengths
    Object.entries(pascoMetrics.skillScores as Record<string, number>).forEach(([skill, score]) => {
      if ((score as number) >= 80) {
        strengths.push(`Strong ${skill.replace(/([A-Z])/g, " $1").trim()}`);
      } else if ((score as number) < 60) {
        weaknesses.push(`${skill.replace(/([A-Z])/g, " $1").trim()} needs improvement`);
        recommendations.push(`Practice ${skill.toLowerCase()} exercises daily`);
      }
    });

    // Analyze subject strengths
    subjectPerformance.forEach((subject) => {
      if (subject.accuracy >= 80) {
        strengths.push(`Excellent grasp of ${subject.subject}`);
      } else if (subject.accuracy < 60) {
        weaknesses.push(`${subject.subject} requires more attention`);
        recommendations.push(`Review ${subject.subject} fundamentals`);
      }
    });

    // Add recommendations based on mistake patterns
    if (mistakePatterns.rushingIndicator) {
      recommendations.push("Slow down and read questions more carefully");
    }
    if (mistakePatterns.confidenceMisalignment.length > 2) {
      recommendations.push("Work on calibrating your confidence levels");
    }

    return { strengths, weaknesses, recommendations };
  };

  const generateComparativeAnalysis = (score: number) => {
    // Simulated comparative data
    const totalParticipants = 10000;
    const percentile = Math.min(99, Math.max(1, Math.round((score / 100) * 85 + Math.random() * 15)));
    const yourRank = Math.round(totalParticipants * (1 - percentile / 100));
    const averageScore = 65 + Math.random() * 10;

    return {
      percentile,
      averageScore,
      yourRank,
      totalParticipants
    };
  };

  const calculateSkillScore = (question: Question | undefined, answer: number | null, confidence: ConfidenceLevel) => {
    if (!question || answer === null) return 0;

    const isCorrect = answer === question.correct;
    const confidenceValue = confidence ? (confidenceValueMap as any)[confidence] : 0.5;
    return isCorrect ? 100 * (0.7 + 0.3 * confidenceValue) : 100 * (0.3 * (1 - confidenceValue));
  };

  const calculateConfidenceAlignment = (answers: (number | null)[], confidence: ConfidenceLevel[], questions: Question[]) => {
    let alignmentScore = 0;
    let validResponses = 0;

    answers.forEach((answer, index) => {
      if (answer !== null && confidence[index] && questions[index]) {
        validResponses++;
        const isCorrect = answer === questions[index].correct;
        const confidenceValue = confidence ? (confidenceValueMap as any)[confidence[index]] : 0.5;
        const alignment = isCorrect ? confidenceValue : 1 - confidenceValue;
        alignmentScore += alignment;
      }
    });

    return validResponses > 0 ? (alignmentScore / validResponses) * 100 : 0;
  };

  useEffect(() => {
    if (!parsedData) {
      navigate("/test");
      return;
    }

    try {
      const correctAnswers = parsedData.answers.filter(
        (answer: number | null, index: number) =>
          answer !== null && parsedData.questions[index] && answer === parsedData.questions[index].correct
      ).length;

      const calculatedScore = (correctAnswers / parsedData.questions.length) * 100;
      setScore(calculatedScore);

      // Animate score
      const duration = 2000;
      const steps = 60;
      const increment = calculatedScore / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        if (currentStep < steps) {
          setAnimatedScore((prev) => Math.min(prev + increment, calculatedScore));
          currentStep++;
        } else {
          clearInterval(timer);
          setAnimatedScore(calculatedScore);
        }
      }, duration / steps);

      // Calculate rewards based on performance
      const xpReward = Math.round(calculatedScore * 10);
      const coinReward = Math.round(calculatedScore * 5);

      // Add rewards
      addXP(xpReward);
      addCoins(coinReward);

      // Show reward popup
      setShowReward({
        xp: xpReward,
        coins: coinReward,
        message: `You scored ${Math.round(calculatedScore)}% on the test!`
      });

      // Calculate VARK profile
      const varkQuestions = parsedData.questions.slice(0, 4);
      const varkAnswers = parsedData.answers.slice(0, 4);

      const varkScores = {
        visual: 0,
        auditory: 0,
        reading: 0,
        kinesthetic: 0
      };

      varkAnswers.forEach((answer: number | null, index: number) => {
        if (answer === null) return;
        if (answer === 0) varkScores.visual += 25;
        else if (answer === 1) varkScores.auditory += 25;
        else if (answer === 2) varkScores.reading += 25;
        else if (answer === 3) varkScores.kinesthetic += 25;
      });

      setVarkProfile(varkScores);

      // PASCO Analysis
      const pascoQuestions = parsedData.questions.slice(4, 11);
      const pascoAnswers = parsedData.answers.slice(4, 11);
      const pascoConfidence = parsedData.confidenceLevels.slice(4, 11);

      const skillScores = {
        logicalReasoning: calculateSkillScore(pascoQuestions[0], pascoAnswers[0], pascoConfidence[0]),
        analyticalAbility: calculateSkillScore(pascoQuestions[1], pascoAnswers[1], pascoConfidence[1]),
        memory: calculateSkillScore(pascoQuestions[2], pascoAnswers[2], pascoConfidence[2]),
        spatialAbility: calculateSkillScore(pascoQuestions[3], pascoAnswers[3], pascoConfidence[3]),
        decisionMaking: calculateSkillScore(pascoQuestions[4], pascoAnswers[4], pascoConfidence[4]),
        patternRecognition: calculateSkillScore(pascoQuestions[5], pascoAnswers[5], pascoConfidence[5]),
        criticalThinking: calculateSkillScore(pascoQuestions[6], pascoAnswers[6], pascoConfidence[6])
      };

      const confidenceAlignment = calculateConfidenceAlignment(pascoAnswers, pascoConfidence, pascoQuestions);

      setPascoMetrics({
        overallScore: Object.values(skillScores).reduce((a, b) => a + b, 0) / 7,
        cognitiveScore: resultData?.sections?.["pasco-assessment"]?.percentage,
        confidenceAlignment,
        skillScores
      });

      // Subject Performance Analysis
      const subjects = new Map();
      const subjectQuestions = parsedData.questions.slice(11);

      if (subjectQuestions.length > 0) {
        subjectQuestions.forEach((question: Question, index: number) => {
          if (!question) return;

          const actualIndex = index + 11;
          const subject = question.section || "General";
          const isCorrect = parsedData.answers[actualIndex] === question.correct;
          const confidence = parsedData.confidenceLevels[actualIndex];
          const confidenceValue = confidence ? (confidenceValueMap as any)[confidence] : 0;

          if (!subjects.has(subject)) {
            subjects.set(subject, {
              subject,
              score: 0,
              timeSpent: 0,
              accuracy: 0,
              confidenceAccuracy: 0,
              totalQuestions: 0
            });
          }

          const current = subjects.get(subject);
          current.totalQuestions += 1;
          current.score += isCorrect ? 1 : 0;
          current.accuracy = (current.score / current.totalQuestions) * 100;
          current.confidenceAccuracy = isCorrect ? confidenceValue * 100 : (1 - confidenceValue) * 100;
        });
      }

      // If no subject data available, create some fallback data for demonstration
      if (subjects.size === 0) {
        const fallbackSubjects = [
          { subject: "Mathematics", accuracy: 85, confidenceAccuracy: 78 },
          { subject: "Science", accuracy: 72, confidenceAccuracy: 65 },
          { subject: "Language", accuracy: 68, confidenceAccuracy: 72 },
          { subject: "History", accuracy: 91, confidenceAccuracy: 88 },
          { subject: "Geography", accuracy: 76, confidenceAccuracy: 69 }
        ];

        fallbackSubjects.forEach((subject) => {
          subjects.set(subject.subject, {
            subject: subject.subject,
            score: Math.round((subject.accuracy / 100) * 10),
            timeSpent: 0,
            accuracy: subject.accuracy,
            confidenceAccuracy: subject.confidenceAccuracy,
            totalQuestions: 10
          });
        });
      }

      setSubjectPerformance(Array.from(subjects.values()));

      // Calculate advanced analytics
      const timeUsed = parsedData.timeUsed || 1800;
      const timeData = analyzeTimeManagement(parsedData.questions, parsedData.answers, timeUsed);
      const mistakePatterns = analyzeMistakePatterns(parsedData.questions, parsedData.answers, parsedData.confidenceLevels);

      const consistency = calculateConfidenceAlignment(parsedData.answers, parsedData.confidenceLevels, parsedData.questions);

      const perfMetrics = calculatePerformanceMetrics(calculatedScore, timeData, consistency);
      setPerformanceMetrics(perfMetrics);

      const strengthsWeaknesses = generateStrengthsWeaknessesAnalysis({ skillScores }, Array.from(subjects.values()), mistakePatterns);

      const comparative = generateComparativeAnalysis(calculatedScore);

      setAnalyticsData({
        mistakePatterns,
        timeAnalysis: timeData,
        strengthsWeaknesses,
        comparativeAnalysis: comparative
      });
    } catch (error) {
      console.error("Error processing test data:", error);
      navigate("/test");
    }
  }, [navigate, addXP, addCoins, parsedData]);

  if (showLessonPlanLoading) {
    return <LessonPlanGenerationTransition onComplete={() => navigate("/ai-lesson-plan")} />;
  }

  if (showLoading) {
    return <ResultsLoadingTransition onComplete={handleLoadingComplete} />;
  }

  if (!parsedData || !pascoMetrics) return null;

  const getPerformanceMessage = () => {
    if (score >= 90) return { title: "Exceptional Performance!", icon: Trophy, color: "text-emerald-600" };
    if (score >= 80) return { title: "Excellent Work!", icon: Star, color: "text-blue-600" };
    if (score >= 70) return { title: "Good Progress!", icon: TrendingUp, color: "text-indigo-600" };
    if (score >= 60) return { title: "Keep Improving!", icon: Target, color: "text-amber-600" };
    return { title: "Room for Growth", icon: Lightbulb, color: "text-orange-600" };
  };

  const performanceMsg = getPerformanceMessage();

  // Extract mapped data
  const overall = resultData?.overall;
  const insights = resultData?.insightsResponse?.data;
  const vark = resultData?.sections?.["vark-assessment"];
  const subjectKnowledge = resultData?.sections?.["subject-knowledge"];

  // Use overall data if available, fallback to previous state
  const displayScore = overall?.percentage ?? 0;
  const performanceRing = {
    datasets: [
      {
        data: [displayScore, 100 - displayScore],
        backgroundColor: [displayScore >= 80 ? "#10B981" : displayScore >= 60 ? "#F59E0B" : "#EF4444", "#E5E7EB"],
        borderWidth: 0
      }
    ]
  };

  const displayTime =
    (overall?.timeEfficiency?.totalTimeUsed &&
      (() => {
        const seconds = overall.timeEfficiency.totalTimeUsed;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const parts = [];
        if (hours > 0) parts.push(`${hours} h`);
        if (minutes > 0) parts.push(`${minutes} m`);
        if (remainingSeconds > 0) parts.push(`${remainingSeconds} s`);

        // If no parts were added (all values are 0), show "0 seconds"
        if (parts.length === 0) {
          return "0 s";
        }

        return parts.join(" ");
      })()) ??
    (parsedData &&
      (() => {
        const seconds = (parsedData as any).timeUsed;
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = seconds % 60;

        const parts = [];
        if (hours > 0) parts.push(`${hours} h`);
        if (minutes > 0) parts.push(`${minutes} m`);
        if (remainingSeconds > 0) parts.push(`${remainingSeconds} s`);

        // If no parts were added (all values are 0), show "0 seconds"
        if (parts.length === 0) {
          return "0 s";
        }

        return parts.join(" ");
      })()) ??
    "0 s"; // Fallback to "0 seconds" if both overall and parsedData are null

  const displayAccuracy =
    overall?.sectionWiseAnalysis?.[0]?.accuracy ??
    (parsedData &&
      Math.round(
        ((parsedData as any).answers.filter((a: any, i: number) => a === (parsedData as any).questions[i]?.correct).length /
          (parsedData as any).questions.length) *
          100
      ));

  // Deep Analytics & Cognitive Profile
  const displaySkillBreakdown = insights?.skill_breakdown ?? pascoMetrics?.skillScores;
  // Advanced radar chart data for PASCO
  const pascoRadarData = {
    labels: Object.keys(displaySkillBreakdown || {}).map((skill) =>
      skill
        .replace(/([A-Z])/g, "\n$1")
        .replace(/_/g, " ")
        .trim()
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ")
    ),
    datasets: [
      {
        label: "Your Score",
        data: Object.values(displaySkillBreakdown || {}),
        backgroundColor: "rgba(9, 77, 136, 0.1)",
        borderColor: "rgb(9, 77, 136)",
        borderWidth: 3,
        pointBackgroundColor: "rgb(9, 77, 136)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      },
      {
        label: "Ideal Score",
        data: Array(Object.keys(displaySkillBreakdown || {}).length).fill(85),
        backgroundColor: "rgba(16, 172, 139, 0.05)",
        borderColor: "rgba(16, 172, 139, 0.3)",
        borderWidth: 2,
        borderDash: [5, 5],
        pointRadius: 0
      }
    ]
  };
  console.log({ displaySkillBreakdown });

  const displayStrengths = insights?.strengths ?? analyticsData?.strengthsWeaknesses?.strengths;
  const displayWeaknesses = insights?.areas_to_improve ?? analyticsData?.strengthsWeaknesses?.weaknesses;
  const displayRecommendations = insights?.recommendations ?? analyticsData?.strengthsWeaknesses?.recommendations;

  // Learning Style
  const displayVarkResults = vark?.subjectWiseResults ?? [];
  const displayVarkQuestions = vark?.questions ?? [];

  // Subject Analysis
  const displaySubjectResults = subjectKnowledge?.subjectWiseResults ?? subjectPerformance;
  const displaySubjectQuestions = subjectKnowledge?.questions ?? [];

  console.log({ performanceMetrics, analyticsData });

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Main Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
              <Activity className="h-4 w-4 text-indigo-600" />
              <span className="text-sm font-medium text-gray-600">Assessment Complete</span>
            </div>
            <h1 className="mb-2 text-4xl font-bold text-gray-900">Your Learning Profile</h1>
            <p className="text-gray-600">Discover your unique learning style and cognitive strengths</p>
          </div>
          {/* Score Hero Section */}
          <div className="relative mb-8 overflow-hidden rounded-3xl bg-white p-8 shadow-xl">
            <div className="absolute right-0 top-0 h-64 w-64 -translate-y-32 translate-x-32 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 opacity-50" />

            <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">
              <div ref={scoreRef}>
                <div className="mb-4 flex items-center gap-3">
                  <performanceMsg.icon className={`h-8 w-8 ${performanceMsg.color}`} />
                  <h2 className={`text-2xl font-bold ${performanceMsg.color}`}>{performanceMsg.title}</h2>
                </div>

                <div className="relative mx-auto h-64 w-64">
                  <Doughnut
                    data={performanceRing}
                    options={{
                      cutout: "75%",
                      plugins: { legend: { display: false }, tooltip: { enabled: false } },
                      animation: { animateRotate: true, duration: 2000 }
                    }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-5xl font-bold text-gray-900">{Number(displayScore).toFixed(2)}%</div>
                    <div className="mt-1 text-sm text-gray-600">Overall Score</div>
                  </div>
                </div>

                <div className="mt-6 flex justify-center gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-indigo-600">{Number(pascoMetrics?.cognitiveScore).toFixed(2)}%</div>
                    <div className="text-sm text-gray-600">Cognitive Score</div>
                  </div>
                  <div className="w-px bg-gray-200" />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-emerald-600">{resultData?.overall?.averageConfidence}%</div>
                    <div className="text-sm text-gray-600">Confidence</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Key Insights</h3>
                {showInsights && (
                  <div className="space-y-3">
                    <div className="animate-fadeInUp flex items-start gap-3 rounded-lg bg-blue-50 p-3">
                      <Zap className="mt-0.5 h-5 w-5 text-blue-600" />
                      <div>
                        <div className="font-medium text-gray-900">Strong Analytical Skills</div>
                        <div className="text-sm text-gray-600">Your logical reasoning is above average</div>
                      </div>
                    </div>
                    <div className="animate-fadeInUp animation-delay-200 flex items-start gap-3 rounded-lg bg-emerald-50 p-3">
                      <Brain className="mt-0.5 h-5 w-5 text-emerald-600" />
                      <div>
                        <div className="font-medium text-gray-900">Balanced Learning Style</div>
                        <div className="text-sm text-gray-600">You can adapt to multiple learning methods</div>
                      </div>
                    </div>
                    <div className="animate-fadeInUp animation-delay-400 flex items-start gap-3 rounded-lg bg-purple-50 p-3">
                      <Target className="mt-0.5 h-5 w-5 text-purple-600" />
                      <div>
                        <div className="font-medium text-gray-900">
                          Focus Area:{" "}
                          {(
                            Object.entries(pascoMetrics.skillScores as Record<string, number>).reduce(
                              (a: [string, number], b: [string, number]) => (a[1] < b[1] ? a : b)
                            ) as [string, number]
                          )[0]
                            .replace(/([A-Z])/g, " $1")
                            .trim()}
                        </div>
                        <div className="text-sm text-gray-600">This skill has the most room for improvement</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
            {[
              { id: "overview", label: "Overview", icon: BarChart3 },
              { id: "analytics", label: "Deep Analytics", icon: BrainCircuit },
              { id: "vark", label: "Learning Style", icon: Fingerprint },
              { id: "cognitive", label: "Cognitive Profile", icon: Brain },
              { id: "subjects", label: "Subject Analysis", icon: BookOpen },
              { id: "mistakes", label: "Mistake Analysis", icon: AlertTriangle }
              // { id: "comparative", label: "Comparative", icon: Users }
            ].map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 font-medium transition-all ${
                    activeSection === section.id
                      ? "scale-105 transform bg-indigo-600 text-white shadow-lg"
                      : "bg-white text-gray-600 hover:bg-gray-50 hover:shadow-md"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {section.label}
                </button>
              );
            })}
          </div>

          {/* Content Sections */}
          {activeSection === "overview" && (
            <div className="space-y-6">
              {/* Quick Stats Grid */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="rounded-xl bg-indigo-100 p-3">
                      <Percent className="h-6 w-6 text-indigo-600" />
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-sm font-medium ${
                        displayScore >= 80
                          ? "bg-emerald-100 text-emerald-700"
                          : displayScore >= 60
                            ? "bg-blue-100 text-blue-700"
                            : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {displayScore >= 80 ? "Excellent" : displayScore >= 60 ? "Good" : "Needs Work"}
                    </span>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{Number(displayScore).toFixed(2)}%</div>
                  <div className="mt-1 text-sm text-gray-600">Overall Score</div>
                  {/* <div className="mt-3 text-xs text-gray-500">
                    {analyticsData?.comparativeAnalysis && <>Better than {analyticsData.comparativeAnalysis.percentile}% of students</>}
                  </div> */}
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="rounded-xl bg-emerald-100 p-3">
                      <Timer className="h-6 w-6 text-emerald-600" />
                    </div>
                    {analyticsData?.timeAnalysis.rushingIndicator && <AlertTriangle className="h-5 w-5 text-amber-500" />}
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{displayTime}</div>
                  <div className="mt-1 text-sm text-gray-600">Time Taken</div>
                  <div className="mt-3 text-xs text-gray-500">
                    {analyticsData?.timeAnalysis.rushingIndicator ? "Completed too quickly" : "Good pace"}
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="rounded-xl bg-purple-100 p-3">
                      <Target className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {resultData?.overall?.totalAttempted && resultData?.overall?.totalCorrect
                      ? `${((resultData.overall.totalCorrect / resultData.overall.totalAttempted) * 100).toFixed(2)}%`
                      : "N/A"}
                  </div>
                  <div className="mt-1 text-sm text-gray-600">Accuracy</div>
                  <div className="mt-3 text-xs text-gray-500">
                    {resultData?.overall?.totalCorrect && resultData?.overall?.totalAttempted
                      ? `${resultData.overall.totalCorrect} correct out of ${resultData.overall.totalAttempted}`
                      : "N/A"}
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-6 shadow-lg">
                  <div className="mb-4 flex items-start justify-between">
                    <div className="rounded-xl bg-amber-100 p-3">
                      <Shield className="h-6 w-6 text-amber-600" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">
                    {resultData?.confidenceAccuracy !== undefined ? `${resultData.confidenceAccuracy.toFixed(2)}%` : "N/A"}
                  </div>
                  <div className="mt-1 text-sm text-gray-600">Confidence Accuracy</div>
                  <div className="mt-3 text-xs text-gray-500">How well your confidence matches performance</div>
                </div>
              </div>

              {/* Achievement Cards */}
              {/* <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-white">
                  <Trophy className="mb-4 h-8 w-8" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {displayScore >= 90
                      ? "Outstanding!"
                      : displayScore >= 80
                        ? "Top Performer"
                        : displayScore >= 70
                          ? "Strong Performance"
                          : "Keep Going!"}
                  </h3>
                  <p className="text-sm opacity-90">
                    {analyticsData?.comparativeAnalysis && (
                      <>You're in the top {100 - analyticsData.comparativeAnalysis.percentile}% of test takers!</>
                    )}
                  </p>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white">
                  <BrainCircuit className="mb-4 h-8 w-8" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {pascoMetrics && Object.values(pascoMetrics.skillScores).filter((s: any) => s >= 80).length} Strong Skills
                  </h3>
                  <p className="text-sm opacity-90">
                    Excelling in{" "}
                    {pascoMetrics &&
                      Object.entries(pascoMetrics.skillScores)
                        .filter(([, v]: any) => v >= 80)
                        .map(([k]) => k.replace(/([A-Z])/g, " $1").trim())
                        .slice(0, 2)
                        .join(" and ")}
                  </p>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 p-6 text-white">
                  <Repeat className="mb-4 h-8 w-8" />
                  <h3 className="mb-2 text-lg font-semibold">
                    {performanceMetrics && Math.round(performanceMetrics.consistency)}% Consistent
                  </h3>
                  <p className="text-sm opacity-90">
                    {performanceMetrics && performanceMetrics.consistency >= 80
                      ? "Very stable performance across sections"
                      : "Some variation in performance detected"}
                  </p>
                </div>
              </div> */}

              {/* Key Insights Summary */}
              <div className="rounded-3xl bg-white p-8 shadow-xl">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">Performance Summary</h2>
                <div className="grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Top Strengths</h3>
                    <div className="space-y-3">
                      {displayStrengths.slice(0, 3).map((strength: any, idx: number) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-600" />
                          <span className="text-gray-700">{strength}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Priority Focus Areas</h3>
                    <div className="space-y-3">
                      {displayWeaknesses.slice(0, 3).map((weakness: any, idx: number) => (
                        <div key={idx} className="flex items-start gap-3">
                          <AlertTriangle className="mt-0.5 h-5 w-5 text-amber-600" />
                          <span className="text-gray-700">{weakness}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "vark" && (
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Your VARK Learning Profile</h2>

              {/* Interactive VARK Visualization */}
              <div className="mb-8 grid gap-6 md:grid-cols-4">
                {(() => {
                  // Create VARK data from resultData or use fallback
                  const varkStyles = [
                    { name: "Visual", slug: "visual", accuracy: vark?.subjectWiseResults?.[0]?.accuracy || 0 },
                    { name: "Auditory", slug: "auditory", accuracy: vark?.subjectWiseResults?.[1]?.accuracy || 0 },
                    { name: "Reading", slug: "reading", accuracy: vark?.subjectWiseResults?.[2]?.accuracy || 0 },
                    { name: "Kinesthetic", slug: "kinesthetic", accuracy: vark?.subjectWiseResults?.[3]?.accuracy || 0 }
                  ];

                  return varkStyles.map((style) => {
                    const Icon = varkIcons[style.slug as keyof typeof varkIcons];
                    const colors = varkColors[style.slug as keyof typeof varkColors];
                    const isSelected = selectedVarkStyle === style.slug;

                    return (
                      <button
                        key={style.slug}
                        onClick={() => setSelectedVarkStyle(isSelected ? null : style.slug)}
                        className={`relative transform rounded-2xl p-6 transition-all ${
                          isSelected ? "scale-105 shadow-2xl" : "hover:scale-102 shadow-lg"
                        }`}
                      >
                        <div className={`absolute inset-0 ${colors?.bg} rounded-2xl opacity-10`} />
                        <div className="relative z-10">
                          <div className={`h-16 w-16 ${colors?.light} mx-auto mb-4 flex items-center justify-center rounded-xl`}>
                            <Icon className={`h-8 w-8 ${colors?.text}`} />
                          </div>
                          <h3 className="mb-2 font-semibold capitalize text-gray-900">{style.name}</h3>
                          <div className="relative mx-auto mb-3 h-24 w-24">
                            <svg className="h-full w-full -rotate-90 transform">
                              <circle cx="48" cy="48" r="40" stroke="#E5E7EB" strokeWidth="8" fill="none" />
                              <circle
                                cx="48"
                                cy="48"
                                r="40"
                                stroke="currentColor"
                                strokeWidth="8"
                                fill="none"
                                strokeDasharray={`${2 * Math.PI * 40}`}
                                strokeDashoffset={`${2 * Math.PI * 40 * (1 - style.accuracy / 100)}`}
                                className={`${colors?.text} transition-all duration-1000`}
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                              <span className="text-xl font-bold text-gray-900">{style.accuracy.toFixed(1)}%</span>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">
                            {style.slug === "visual" && "Learns through images & diagrams"}
                            {style.slug === "auditory" && "Learns through listening & discussion"}
                            {style.slug === "reading" && "Learns through text & notes"}
                            {style.slug === "kinesthetic" && "Learns through practice & experience"}
                          </p>
                        </div>
                      </button>
                    );
                  });
                })()}
              </div>

              {selectedVarkStyle && (
                <div className="animate-fadeInUp rounded-xl bg-gray-50 p-6">
                  <h4 className="mb-3 font-semibold text-gray-900">
                    Optimized Learning Strategies for {selectedVarkStyle.charAt(0).toUpperCase() + selectedVarkStyle.slice(1)} Learners
                  </h4>
                  <ul className="space-y-2">
                    {selectedVarkStyle === "visual" && (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600">•</span>
                          <span className="text-sm text-gray-600">Use mind maps and flowcharts for complex topics</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600">•</span>
                          <span className="text-sm text-gray-600">Watch video lectures and visual demonstrations</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600">•</span>
                          <span className="text-sm text-gray-600">Color-code your notes and use highlighters</span>
                        </li>
                      </>
                    )}
                    {selectedVarkStyle === "auditory" && (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600">•</span>
                          <span className="text-sm text-gray-600">Record lectures and listen to them repeatedly</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600">•</span>
                          <span className="text-sm text-gray-600">Join study groups for discussions</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-600">•</span>
                          <span className="text-sm text-gray-600">Use mnemonics and verbal repetition</span>
                        </li>
                      </>
                    )}
                    {selectedVarkStyle === "reading" && (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600">•</span>
                          <span className="text-sm text-gray-600">Create detailed written summaries</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600">•</span>
                          <span className="text-sm text-gray-600">Use lists and organized note-taking</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-amber-600">•</span>
                          <span className="text-sm text-gray-600">Read multiple sources on the same topic</span>
                        </li>
                      </>
                    )}
                    {selectedVarkStyle === "kinesthetic" && (
                      <>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600">•</span>
                          <span className="text-sm text-gray-600">Use hands-on experiments and simulations</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600">•</span>
                          <span className="text-sm text-gray-600">Take frequent breaks and move while studying</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-600">•</span>
                          <span className="text-sm text-gray-600">Apply concepts to real-world scenarios</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeSection === "cognitive" && (
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Cognitive Abilities Profile</h2>

              <div className="grid gap-8 lg:grid-cols-2">
                <div className="h-96">
                  <Radar
                    data={pascoRadarData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: {
                          position: "bottom",
                          labels: {
                            padding: 20,
                            font: { size: 12 }
                          }
                        },
                        tooltip: {
                          callbacks: {
                            label: function (context) {
                              return `${context.dataset.label}: ${Math.round(context.raw)}%`;
                            }
                          }
                        }
                      },
                      scales: {
                        r: {
                          beginAtZero: true,
                          max: 100,
                          ticks: {
                            stepSize: 20,
                            display: true,
                            font: {
                              size: 10
                            },
                            callback: function (value) {
                              return value + "%";
                            }
                          },
                          grid: {
                            color: "rgba(0, 0, 0, 0.1)",
                            lineWidth: 1
                          },
                          angleLines: {
                            color: "rgba(0, 0, 0, 0.1)",
                            lineWidth: 1
                          },
                          pointLabels: {
                            font: { size: 11, weight: "bold" },
                            padding: 15
                          }
                        }
                      }
                    }}
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Skill Breakdown</h3>
                  {displaySkillBreakdown &&
                    Object.entries(displaySkillBreakdown).map(([skill, value]) => (
                      <div key={skill} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {skill
                              .replace(/([A-Z])/g, " $1")
                              .replace(/_/g, " ")
                              .trim()
                              .split(" ")
                              .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                              .join(" ")}
                          </span>
                          <span className="text-sm font-semibold text-gray-900">{Math.round(value as number)}%</span>
                        </div>
                        <div className="relative h-3 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ${
                              (value as number) >= 80
                                ? "bg-emerald-500"
                                : (value as number) >= 60
                                  ? "bg-blue-500"
                                  : (value as number) >= 40
                                    ? "bg-amber-500"
                                    : "bg-red-500"
                            }`}
                            style={{ width: `${value}%` }}
                          >
                            <div className="animate-shimmer absolute inset-0 bg-white/20" />
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-indigo-50 p-6">
                <h4 className="mb-2 font-semibold text-indigo-900">Cognitive Strengths</h4>
                <p className="text-sm text-indigo-700">
                  Your strongest cognitive abilities are{" "}
                  {displayStrengths
                    .slice(0, 2)
                    .map((s) =>
                      s
                        .replace(/([A-Z])/g, " $1")
                        .trim()
                        .toLowerCase()
                    )
                    .join(" and ")}
                  . These skills will be your greatest assets in competitive exams.
                </p>
              </div>
            </div>
          )}

          {activeSection === "subjects" && (
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Subject Performance Analysis</h2>

              {displaySubjectResults && displaySubjectResults.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {displaySubjectResults.map((subject, index) => (
                    <div
                      key={subject.subject}
                      className="relative rounded-2xl border-2 border-gray-100 p-6 transition-all hover:border-indigo-200 hover:shadow-lg"
                      style={{
                        animationDelay: `${index * 100}ms`
                      }}
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <h3 className="font-semibold text-gray-900">{subject.name}</h3>
                        <span
                          className={`text-2xl font-bold ${
                            subject.accuracy >= 80
                              ? "text-emerald-600"
                              : subject.accuracy >= 60
                                ? "text-blue-600"
                                : subject.accuracy >= 40
                                  ? "text-amber-600"
                                  : "text-red-600"
                          }`}
                        >
                          {Math.round(subject.accuracy)}%
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="mb-1 flex justify-between text-sm">
                            <span className="text-gray-600">Accuracy</span>
                            <span className="font-medium">{Math.round(subject.accuracy)}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-1000"
                              style={{ width: `${subject.accuracy}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1 flex justify-between text-sm">
                            <span className="text-gray-600">Confidence</span>
                            <span className="font-medium">{Math.round(subject.confidence)}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-1000"
                              style={{ width: `${subject.confidence}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-gray-100 pt-4">
                        <div className="flex items-center gap-2 text-sm">
                          {subject.accuracy >= 80 ? (
                            <>
                              <Sparkles className="h-4 w-4 text-emerald-600" />
                              <span className="font-medium text-emerald-600">Excellent!</span>
                            </>
                          ) : subject.accuracy >= 60 ? (
                            <>
                              <TrendingUp className="h-4 w-4 text-blue-600" />
                              <span className="font-medium text-blue-600">Good Progress</span>
                            </>
                          ) : (
                            <>
                              <Target className="h-4 w-4 text-amber-600" />
                              <span className="font-medium text-amber-600">Needs Focus</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <BookOpen className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">No Subject Data Available</h3>
                  <p className="mx-auto max-w-md text-gray-600">
                    Subject performance analysis requires questions with section classifications. This data will be available when you
                    complete a full assessment with categorized questions.
                  </p>

                  {/* Fallback: Show overall performance breakdown */}
                  <div className="mx-auto mt-8 grid max-w-2xl gap-4 md:grid-cols-3">
                    <div className="rounded-xl bg-blue-50 p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{Math.round(displayScore)}%</div>
                      <div className="text-sm text-gray-600">Overall Score</div>
                    </div>
                    <div className="rounded-xl bg-emerald-50 p-4 text-center">
                      <div className="text-2xl font-bold text-emerald-600">
                        {parsedData &&
                          Math.round(
                            ((parsedData as any).answers.filter((a: any, i: number) => a === (parsedData as any).questions[i]?.correct)
                              .length /
                              (parsedData as any).questions.length) *
                              100
                          )}
                      </div>
                      <div className="text-sm text-gray-600">Accuracy</div>
                    </div>
                    <div className="rounded-xl bg-purple-50 p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {pascoMetrics && Math.round(pascoMetrics.confidenceAlignment)}%
                      </div>
                      <div className="text-sm text-gray-600">Confidence</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Deep Analytics Section */}
          {activeSection === "analytics" && analyticsData && performanceMetrics && (
            <div className="space-y-6">
              {/* Performance Metrics Overview */}
              <div className="rounded-3xl bg-white p-8 shadow-xl">
                <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-900">
                  <Activity className="h-6 w-6 text-indigo-600" />
                  Performance Metrics
                </h2>

                <div className="mb-8 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
                  {Object.entries(performanceMetrics)?.map(([metric, value]) => (
                    <div key={metric} className="rounded-xl bg-gray-50 p-4 text-center">
                      <div className="mb-1 text-3xl font-bold text-indigo-600">{Math.round(value)}%</div>
                      <div className="text-sm capitalize text-gray-600">{metric.replace(/([A-Z])/g, " $1").trim()}</div>
                    </div>
                  ))}
                </div>

                {/* Time Analysis Chart */}
                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Time Management Analysis</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4">
                        <div className="flex items-center gap-3">
                          <Timer className="h-5 w-5 text-blue-600" />
                          <span className="text-gray-700">Average Time per Question</span>
                        </div>
                        <span className="font-semibold text-gray-900">{resultData?.timeMetrics?.averageTimePerQuestion}s</span>
                      </div>

                      {/* {analyticsData.timeAnalysis.rushingIndicator && (
                        <div className="flex items-start gap-3 rounded-lg bg-amber-50 p-4">
                          <AlertTriangle className="mt-0.5 h-5 w-5 text-amber-600" />
                          <div>
                            <div className="font-medium text-gray-900">Rushing Detected</div>
                            <div className="text-sm text-gray-600">You completed questions significantly faster than recommended</div>
                          </div>
                        </div>
                      )} */}

                      {/* <div className="rounded-lg bg-gray-50 p-4">
                        <div className="mb-2 flex justify-between text-sm">
                          <span className="text-gray-600">Time Efficiency</span>
                          <span className="font-medium">{resultData?.timeMetrics?.timeEfficiency}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-1000"
                            style={{ width: `${resultData?.timeMetrics?.timeEfficiency}%` }}
                          />
                        </div>
                      </div> */}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-4 text-lg font-semibold text-gray-900">Performance Radar</h3>
                    <div className="h-64">
                      <Radar
                        data={{
                          labels: ["Score", "Speed", "Accuracy", "Time Management"],
                          datasets: [
                            {
                              label: "Your Performance",
                              data: [
                                Math.min(performanceMetrics.overallScore, 100),
                                Math.min(performanceMetrics.speed, 100),
                                Math.min(performanceMetrics.accuracy, 100),
                                Math.min(performanceMetrics.timeManagement, 100),
                                Math.min(performanceMetrics.consistency, 100),
                                Math.min(performanceMetrics.improvement + 50, 100)
                              ],
                              backgroundColor: "rgba(99, 102, 241, 0.2)",
                              borderColor: "rgb(99, 102, 241)",
                              borderWidth: 2,
                              pointBackgroundColor: "rgb(99, 102, 241)",
                              pointBorderColor: "#fff",
                              pointBorderWidth: 2
                            }
                          ]
                        }}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          plugins: { legend: { display: false } },
                          scales: {
                            r: {
                              beginAtZero: true,
                              max: 100,
                              ticks: { display: false },
                              grid: { color: "rgba(0, 0, 0, 0.05)" }
                            }
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="rounded-3xl bg-white p-8 shadow-xl">
                <h2 className="mb-6 text-2xl font-bold text-gray-900">Strengths & Areas for Improvement</h2>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      Your Strengths
                    </h3>
                    {displayStrengths.map((strength, idx) => (
                      <div key={idx} className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
                        {strength}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                      Areas to Improve
                    </h3>
                    {displayWeaknesses.map((weakness, idx) => (
                      <div key={idx} className="rounded-lg bg-amber-50 p-3 text-sm text-amber-700">
                        {weakness}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h3 className="flex items-center gap-2 font-semibold text-gray-900">
                      <Lightbulb className="h-5 w-5 text-indigo-600" />
                      Recommendations
                    </h3>
                    {displayRecommendations.map((rec, idx) => (
                      <div key={idx} className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-700">
                        {rec}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mistake Analysis Section */}
          {activeSection === "mistakes" && analyticsData && (
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-900">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
                Detailed Mistake Analysis
              </h2>

              {/* Mistake Patterns Overview */}
              <div className="mb-8 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Common Mistake Patterns</h3>
                  {analyticsData.mistakePatterns.commonMistakes.length > 0 ? (
                    <div className="space-y-3">
                      {analyticsData.mistakePatterns.commonMistakes.map((pattern, idx) => (
                        <div key={idx} className="flex items-center justify-between rounded-lg bg-red-50 p-3">
                          <span className="capitalize text-gray-700">{pattern.type} Questions</span>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-red-600">{resultData?.totalMistakes} mistakes</div>
                            {/* <div className="text-xs text-gray-600">{pattern.percentage.toFixed(1)}% of questions</div> */}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No consistent mistake patterns detected</p>
                  )}
                </div>

                <div>
                  <h3 className="mb-4 text-lg font-semibold text-gray-900">Mistakes by Topic</h3>
                  <div className="space-y-3">
                    {Object.entries(resultData?.sections || {})
                      .sort(([, a]: any, [, b]: any) => b.mistakes - a.mistakes)
                      .slice(0, 5)
                      .map(([topic, data]: any) => (
                        <button
                          key={topic}
                          onClick={() => setExpandedAnalysis(expandedAnalysis === topic ? null : topic)}
                          className="w-full rounded-lg bg-gray-50 p-3 text-left transition-colors hover:bg-gray-100"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-900">
                              {topic
                                .split("-")
                                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                                .join(" ")}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">
                                {data.mistakes} incorrect answer{data.mistakes !== 1 ? "s" : ""}
                              </span>
                              <ChevronRight
                                className={`h-4 w-4 text-gray-400 transition-transform ${expandedAnalysis === topic ? "rotate-90" : ""}`}
                              />
                            </div>
                          </div>
                        </button>
                      ))}
                    {/* {Object.entries(analyticsData.mistakePatterns.byTopic)
                      .sort(([, a]: any, [, b]: any) => b.count - a.count)
                      .slice(0, 5)
                      .map(([topic, data]: any) => (
                        <button
                          key={topic}
                          onClick={() => setExpandedAnalysis(expandedAnalysis === topic ? null : topic)}
                          className="w-full rounded-lg bg-gray-50 p-3 text-left transition-colors hover:bg-gray-100"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-900">{topic}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-gray-600">{data.count} mistakes</span>
                              <ChevronRight
                                className={`h-4 w-4 text-gray-400 transition-transform ${expandedAnalysis === topic ? "rotate-90" : ""}`}
                              />
                            </div>
                          </div>
                        </button>
                      ))} */}
                  </div>
                </div>
              </div>

              {/* Confidence Misalignment */}
              {analyticsData.mistakePatterns.confidenceMisalignment.length > 0 && (
                <div className="mt-8 rounded-xl bg-amber-50 p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-semibold text-amber-900">
                    <Info className="h-5 w-5" />
                    Confidence Calibration Issue
                  </h3>
                  <p className="mb-3 text-sm text-amber-700">
                    You were highly confident on {analyticsData.mistakePatterns.confidenceMisalignment.length} questions that you answered
                    incorrectly. This suggests a need to better calibrate your confidence levels.
                  </p>
                  <div className="grid gap-2 md:grid-cols-2">
                    {analyticsData.mistakePatterns.confidenceMisalignment.slice(0, 4).map((item: any, idx: number) => (
                      <div key={idx} className="rounded bg-amber-100 p-2 text-xs">
                        <span className="font-medium">{item.topic}</span> -
                        <span className="text-amber-600"> {item.confidence} confident</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Comparative Analysis Section */}
          {activeSection === "comparative" && analyticsData && (
            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-gray-900">
                <Users className="h-6 w-6 text-indigo-600" />
                Comparative Performance Analysis
              </h2>

              <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 p-6 text-center">
                  <div className="mb-2 text-4xl font-bold text-indigo-600">{analyticsData.comparativeAnalysis.percentile}th</div>
                  <div className="text-sm text-gray-600">Percentile</div>
                  <div className="mt-1 text-xs text-gray-500">
                    Better than {analyticsData.comparativeAnalysis.percentile}% of test takers
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 p-6 text-center">
                  <div className="mb-2 text-4xl font-bold text-emerald-600">#{analyticsData.comparativeAnalysis.yourRank}</div>
                  <div className="text-sm text-gray-600">Your Rank</div>
                  <div className="mt-1 text-xs text-gray-500">
                    Out of {analyticsData.comparativeAnalysis.totalParticipants.toLocaleString()}
                  </div>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 p-6 text-center">
                  <div className="mb-2 text-4xl font-bold text-amber-600">
                    {Math.round(analyticsData.comparativeAnalysis.averageScore)}%
                  </div>
                  <div className="text-sm text-gray-600">Average Score</div>
                  <div className="mt-1 text-xs text-gray-500">Across all participants</div>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center">
                  <div className="mb-2 text-4xl font-bold text-purple-600">
                    {displayScore > analyticsData.comparativeAnalysis.averageScore ? "+" : ""}
                    {Math.round(displayScore - analyticsData.comparativeAnalysis.averageScore)}%
                  </div>
                  <div className="text-sm text-gray-600">vs Average</div>
                  <div className="mt-1 text-xs text-gray-500">
                    {displayScore > analyticsData.comparativeAnalysis.averageScore ? "Above" : "Below"} average
                  </div>
                </div>
              </div>

              {/* Distribution Chart */}
              <div className="rounded-xl bg-gray-50 p-6">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">Score Distribution</h3>
                <div className="h-64">
                  <Bar
                    data={{
                      labels: ["0-20", "21-40", "41-60", "61-80", "81-100"],
                      datasets: [
                        {
                          label: "Number of Students",
                          data: [150, 450, 2800, 4200, 2400],
                          backgroundColor: ["#EF4444", "#F59E0B", "#3B82F6", "#10B981", "#8B5CF6"],
                          borderWidth: 0,
                          borderRadius: 8
                        }
                      ]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: {
                          callbacks: {
                            label: (context) => `${context.parsed.y} students`
                          }
                        }
                      },
                      scales: {
                        y: {
                          beginAtZero: true,
                          ticks: {
                            callback: (value) => value.toLocaleString()
                          }
                        }
                      }
                    }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-sm">
                  <ArrowUpRight className="h-4 w-4 text-indigo-600" />
                  <span className="text-gray-700">
                    Your score: <span className="font-semibold text-indigo-600">{Math.round(displayScore)}%</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Action Section */}
          <div className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
            <div className="absolute right-0 top-0 h-96 w-96 -translate-y-48 translate-x-48 rounded-full bg-white/10" />
            <div className="relative z-10 text-center">
              <h2 className="mb-2 text-2xl font-bold">Ready to Accelerate Your Learning?</h2>
              <p className="mb-6 text-indigo-100">Get your personalized AI-powered study plan based on your unique profile</p>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <button
                  onClick={handleLessonPlanClick}
                  className="inline-flex transform items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-indigo-600 shadow-lg transition-all hover:scale-105 hover:bg-indigo-50"
                >
                  <Sparkles className="h-5 w-5" />
                  Generate AI Study Plan
                  <ChevronRight className="h-5 w-5" />
                </button>

                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/20 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
                >
                  <Download className="h-5 w-5" />
                  Download Report
                </button>

                <button className="inline-flex items-center gap-2 rounded-xl bg-white/20 px-8 py-4 font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30">
                  <Share2 className="h-5 w-5" />
                  Share Results
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </>
  );
}
