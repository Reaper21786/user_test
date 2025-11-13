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
import { Book, BookOpen, Brain, ChevronRight, Shield, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, Radar } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import { LessonPlanGenerationTransition } from "../components/LessonPlanGenerationTransition";
import { ResultsLoadingTransition } from "../components/ResultsLoadingTransition";
import { useAppSelector } from "../redux/hooks";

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
  // visual: number;
  // auditory: number;
  reading: number;
  // kinesthetic: number;
}

interface Question {
  correct: number;
  section: string;
}

// type ConfidenceLevel = "not_at_all" | "slightly" | "moderately" | "very" | "extremely" | null;

export function ResultsPage_old() {
  const navigate = useNavigate();
  const resultData = useAppSelector((state) => state.userData.userExamResult?.resultData);
  const parsedData = useAppSelector((state) => state.userData.userExamResult?.testData);
  const [showLoading, setShowLoading] = useState(true);
  const [showLessonPlanLoading, setShowLessonPlanLoading] = useState(false);
  const [score, setScore] = useState(0);
  const [subjectPerformance, setSubjectPerformance] = useState<any[]>([]);
  const [pascoMetrics, setPascoMetrics] = useState<any>(null);
  // const [activeTab, setActiveTab] = useState("overview");
  // const [showReward, setShowReward] = useState<{ xp: number; coins: number; message: string } | null>(null);
  // const { addXP, addCoins } = useGameStore();
  const [varkProfile, setVarkProfile] = useState<VARKProfile>({
    // visual: 0,
    // auditory: 0,
    reading: 0
    // kinesthetic: 0
  });

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  const handleLessonPlanClick = () => {
    setShowLessonPlanLoading(true);
    localStorage.setItem("varkProfile", JSON.stringify(varkProfile));
    // Add a small delay to show the loading animation
    setTimeout(() => {
      navigate("/ai-lesson-plan");
    }, 3000);
  };

  // const confidenceValueMap = {
  //   not_at_all: 0,
  //   slightly: 0.25,
  //   moderately: 0.5,
  //   very: 0.75,
  //   extremely: 1
  // };

  const calculateSkillScore = (question: Question | undefined, confidence: number) => {
    if (!question) return 0;
    const isCorrect = question.correct === 1;
    const confidenceValue = confidence / 100;
    return isCorrect ? 100 * (0.7 + 0.3 * confidenceValue) : 100 * (0.3 * (1 - confidenceValue));
  };

  // const calculateConfidenceAlignment = (answers: (number | null)[], confidence: ConfidenceLevel[], questions: Question[]) => {
  //   let alignmentScore = 0;
  //   let validResponses = 0;

  //   answers.forEach((answer, index) => {
  //      if (answer !== null && confidence[index] && questions[index]) {
  //       validResponses++;
  //       const isCorrect = answer === questions[index].correct;
  //       const confidenceValue = confidenceValueMap[confidence[index]];
  //       const alignment = isCorrect ? confidenceValue : 1 - confidenceValue;
  //       alignmentScore += alignment;
  //     }
  //   });

  //   return validResponses > 0 ? (alignmentScore / validResponses) * 100 : 0;
  // };

  useEffect(() => {
    try {
      // const correctAnswers = parsedData.answers.filter(
      //   (answer: number | null, index: number) =>
      //     answer !== null && parsedData.questions[index] && answer === parsedData.questions[index].correct
      // ).length;
      const { overall, sections } = resultData;
      const { percentage: confidencePercentage } = overall;
      const { ["subject-knowledge"]: subjectKnowledge } = sections;
      const { ["pasco-assessment"]: pascoAssessment } = sections;
      // const { percentage: pascoPercentage } = sections["pasco-assessment"];
      // const { percentage: varkPercentage } = sections["vark-assessment"];
      setScore(confidencePercentage);

      // Calculate rewards based on performance
      // const xpReward = Math.round(calculatedScore * 10);
      //  const coinReward = Math.round(calculatedScore * 5);

      // Add rewards
      // addXP(xpReward);
      // addCoins(coinReward);

      // Show reward popup
      // setShowReward({
      //   xp: xpReward,
      //   coins: coinReward,
      //   message: `You scored ${Math.round(calculatedScore)}% on the test!`
      // });

      // Calculate VARK profile
      const varkQuestions = parsedData.questions.slice(0, 4);
      const varkAnswers = parsedData.answers.slice(0, 4);

      const varkScores = {
        // visual: 0,
        // auditory: 0,
        reading: 0
        // kinesthetic: 0
      };

      varkAnswers.forEach((answer: number | null, index: number) => {
        if (answer === null) return;
        // if (answer === 0) varkScores.visual += 25;
        // else if (answer === 1) varkScores.auditory += 25;
        else if (answer === 2) varkScores.reading += 25;
        // else if (answer === 3) varkScores.kinesthetic += 25;
      });

      setVarkProfile(varkScores);

      // PASCO Analysis
      // const pascoQuestions = parsedData.questions.slice(4, 11);
      // const pascoAnswers = parsedData.answers.slice(4, 11);
      // const pascoConfidence = parsedData.confidenceLevels.slice(4, 11);

      // const skillScores = {
      //   logicalReasoning: calculateSkillScore(pascoQuestions[0], pascoAnswers[0], pascoConfidence[0]),
      //   analyticalAbility: calculateSkillScore(pascoQuestions[1], pascoAnswers[1], pascoConfidence[1]),
      //   memory: calculateSkillScore(pascoQuestions[2], pascoAnswers[2], pascoConfidence[2]),
      //   spatialAbility: calculateSkillScore(pascoQuestions[3], pascoAnswers[3], pascoConfidence[3]),
      //   decisionMaking: calculateSkillScore(pascoQuestions[4], pascoAnswers[4], pascoConfidence[4]),
      //   patternRecognition: calculateSkillScore(pascoQuestions[5], pascoAnswers[5], pascoConfidence[5]),
      //   criticalThinking: calculateSkillScore(pascoQuestions[6], pascoAnswers[6], pascoConfidence[6])
      // };
      // const confidenceAlignment = calculateConfidenceAlignment(pascoAnswers, pascoConfidence, pascoQuestions);

      const poscoSubjects = [] as string[];
      const skillScores = pascoAssessment?.subjectWiseResults?.map((item: any) => {
        poscoSubjects.push(item.name);
        return {
          [item?.slug]: calculateSkillScore(item, item.confidence)
        };
      });

      setPascoMetrics({
        poscoSubjects,
        skillScores
      });

      // Subject Performance Analysis
      const subjects = new Map();
      subjectKnowledge?.subjectWiseResults?.forEach(
        (question: {
          accuracy: number;
          attempted: number;
          averageConfidence: number;
          confidence: number;
          correct: number;
          name: string;
          slug: string;
          total: number;
        }) => {
          if (!question) return;
          const subject = question.name;
          if (!subjects.has(subject)) {
            subjects.set(subject, {
              subject,
              score: 0,
              timeSpent: 0,
              accuracy: 0,
              confidenceAccuracy: 0
            });
          }
          const current = subjects.get(subject);
          current.score += question.correct ? 1 : 0;
          current.accuracy = question?.accuracy;
          current.confidenceAccuracy = question.confidence;
        }
      );

      setSubjectPerformance(Array.from(subjects.values()));
    } catch (error) {
      console.error("Error processing test data:", error);
      navigate("/test");
    }
  }, [navigate]);

  if (showLessonPlanLoading) {
    return <LessonPlanGenerationTransition onComplete={() => navigate("/ai-lesson-plan")} />;
  }

  if (showLoading) {
    return <ResultsLoadingTransition onComplete={handleLoadingComplete} />;
  }

  if (!parsedData || !pascoMetrics) return null;

  const performanceData = {
    labels: subjectPerformance.map((s: any) => s.subject),
    datasets: [
      {
        label: "Accuracy",
        data: subjectPerformance.map((s: any) => s.accuracy),
        backgroundColor: "rgba(9, 77, 136, 0.2)",
        borderColor: "rgb(9, 77, 136)",
        borderWidth: 2,
        fill: true
      },
      {
        label: "Confidence Accuracy",
        data: subjectPerformance.map((s: any) => s.confidenceAccuracy),
        backgroundColor: "rgba(16, 172, 139, 0.2)",
        borderColor: "rgb(16, 172, 139)",
        borderWidth: 2,
        fill: true
      }
    ]
  };

  const pascoData = {
    labels: pascoMetrics?.poscoSubjects,
    datasets: [
      {
        label: "PASCO Skills",
        data: pascoMetrics.skillScores.map((item: any) => item[Object.keys(item)[0]]),
        backgroundColor: "rgba(9, 77, 136, 0.2)",
        borderColor: "rgb(9, 77, 136)",
        borderWidth: 2,
        pointBackgroundColor: "rgb(9, 77, 136)"
      }
    ]
  };

  // const timeDistributionData = {
  //   labels: ["Reading", "Analysis", "Answer Selection", "Review"],
  //   datasets: [
  //     {
  //       data: [30, 40, 20, 10],
  //       backgroundColor: ["rgba(9, 77, 136, 0.8)", "rgba(16, 172, 139, 0.8)", "rgba(10, 125, 100, 0.8)", "rgba(6, 52, 86, 0.8)"]
  //     }
  //   ]
  // };

  // const skillMasteryData = {
  //   "Knowledge Depth": score,
  //   "Time Management": 88,
  //   "Answer Quality": Math.round(pascoMetrics?.skillScores.analyticalAbility || 0),
  //   "Concept Understanding": Math.round(pascoMetrics?.skillScores.criticalThinking || 0),
  //   "Problem Solving": Math.round(pascoMetrics?.skillScores.logicalReasoning || 0),
  //   "Exam Strategy": Math.round(pascoMetrics?.skillScores.decisionMaking || 0)
  // };

  return (
    <>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <div className="hidden w-80 flex-col bg-[#094d88] p-6 text-white lg:flex">
          <div className="flex items-center justify-center gap-3 text-xl font-semibold">
            <img src="/Logo.png" alt="Edgeup Logo" className="h-12 object-contain" />
            {/* <div>
              <div className="font-semibold">Test Results</div>
              <div className="text-sm opacity-80">{new Date(parsedData?.submitTime).toLocaleDateString()}</div>
            </div> */}
          </div>

          {/* Quick Stats */}
          <div className="mt-8 space-y-6">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                <span>Test Results Date</span>
              </div>
              <div className="text-2xl font-bold">{new Date(parsedData?.submitTime).toLocaleDateString()}</div>
              {/* <div className="text-sm opacity-80">+5% improvement</div> */}
            </div>
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                <span>Overall Score</span>
              </div>
              <div className="text-2xl font-bold">{Math.round(score)}%</div>
              {/* <div className="text-sm opacity-80">+5% improvement</div> */}
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Brain className="h-5 w-5" />
                <span>PASCO Score</span>
              </div>
              <div className="text-2xl font-bold">{Math.round(resultData?.sections?.["pasco-assessment"]?.percentage)}%</div>
              {/* <div className="text-sm opacity-80">High Potential</div> */}
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span>Confidence</span>
              </div>
              <div className="text-2xl font-bold">{Math.round(resultData?.overall?.averageConfidence)}%</div>
              {/* <div className="text-sm opacity-80">Strong alignment</div> */}
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          {/* VARK Analysis */}
          <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-lg font-semibold">VARK Learning Style Analysis</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {resultData?.sections?.["vark-assessment"]?.subjectWiseResults?.map((style: any, percentage: any) => (
                <div key={style} className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        style === "visual"
                          ? "bg-blue-50 text-blue-600"
                          : style === "auditory"
                            ? "bg-green-50 text-green-600"
                            : style === "Reading/Writing"
                              ? "bg-yellow-50 text-yellow-600"
                              : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      {/* {style === "visual" && <Eye className="w-5 h-5" />} */}
                      {/* {style === "auditory" && <Headphones className="w-5 h-5" />} */}
                      {style?.name && <BookOpen className="h-5 w-5" />}
                      {/* {style === "kinesthetic" && <HandMetal className="w-5 h-5" />} */}
                    </div>
                    <div>
                      <h3 className="font-medium capitalize">{style?.name}</h3>
                      <p className="text-sm text-gray-600">{resultData?.sections?.["vark-assessment"]?.percentage}% affinity</p>
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                      style={{ width: `${resultData?.sections?.["vark-assessment"]?.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Charts */}
          <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold">Subject Performance</h2>
              <div className="h-80">
                <Bar
                  data={performanceData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      y: {
                        beginAtZero: true,
                        max: 100
                      }
                    }
                  }}
                />
              </div>
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold">PASCO Analysis</h2>
              <div className="h-80">
                <Radar
                  data={pascoData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                      r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                          stepSize: 20
                        }
                      }
                    }
                  }}
                />
              </div>
            </div>

            {/* <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-lg font-semibold mb-6">Time Distribution</h2>
              <div className="h-80">
                <Pie
                  data={timeDistributionData}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false
                  }}
                />
              </div>
            </div> */}

            {/* <div className="bg-white p-6 rounded-xl shadow-sm">
              <h2 className="text-lg font-semibold mb-6">Skill Mastery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(skillMasteryData).map(([skill, value], index) => (
                  <div key={skill} className="relative">
                    <div
                      className={`aspect-square rounded-xl p-4 flex flex-col items-center justify-center text-center ${
                        value >= 80 ? "bg-green-50 text-green-700" : value >= 60 ? "bg-yellow-50 text-yellow-700" : "bg-red-50 text-red-700"
                      }`}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          <path
                            d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                            opacity="0.2"
                          />
                          <path d="M50 10 L90 30 L90 70 L50 90 L10 70 L10 30 Z" fill="currentColor" opacity="0.1" />
                        </svg>
                      </div>
                      <div className="relative z-10">
                        <div className="text-3xl font-bold mb-1">{Math.round(value)}%</div>
                        <div className="text-sm font-medium">{skill}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div> */}
          </div>

          {/* Action Button */}
          <div className="rounded-xl bg-white p-6 text-center shadow-sm">
            <button
              onClick={handleLessonPlanClick}
              className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-white transition-colors hover:bg-green-700"
            >
              <Book className="h-5 w-5" />
              <span>Generate AI Lesson Plan</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Reward Popup */}
      {/* {showReward && <RewardPopup reward={showReward} onClose={() => setShowReward(null)} />} */}
    </>
  );
}
