import BackButton from "@/components/BackButton";
import { useExamAnalysisQuery } from "@/redux/apiService/examApisService";
import { Brain, ChevronDown, ChevronUp, Lightbulb, Star, Target } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export function ExamAnswerViewPage() {
  const { questionId, examId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const mcqPath = location.pathname.includes("mcq-exam");
  const [expandedSections, setExpandedSections] = useState<string[]>(["keywords"]);
  const { data: examAnalysis } = useExamAnalysisQuery({
    examId: examId as string,
    page: 1,
    limit: 10
  });

  const questionData = examAnalysis?.userExamResponses?.rows.find((row) => row.id === questionId);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => (prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]));
  };

  const isSectionExpanded = (section: string) => expandedSections.includes(section);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="mb-4 flex items-center gap-4">
            <BackButton
              iconOnly
              onClick={() => {
                if (mcqPath) {
                  navigate(`/mcq-exam/${examId}`);
                } else {
                  navigate(`/discriptive-exam/${examId}`);
                }
              }}
            />
            <h1 className="text-xl font-semibold text-gray-900">
              {mcqPath ? questionData?.liveMcqQuestion?.question : questionData?.liveDescriptiveQuestion?.question}
            </h1>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">{/* {examData.studentName} • ID: {examData.studentId} */}</div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="text-sm text-indigo-600">Time Spent:</div>
                <div className="text-sm font-medium">{questionData?.duration || 0} minutes</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-sm text-green-600">Score:</div>
                <div className="text-sm font-medium">
                  {examAnalysis?.userLiveExam?.percentage ? `${examAnalysis?.userLiveExam?.percentage}%` : "0%"}
                </div>
              </div>

              {/* <div className="flex items-center gap-2">
                <button className="rounded-lg p-2 transition-colors hover:bg-gray-100">
                  <Share2 className="h-5 w-5" />
                </button>
                <button className="rounded-lg p-2 transition-colors hover:bg-gray-100">
                  <Download className="h-5 w-5" />
                </button>
                <button className="rounded-lg p-2 transition-colors hover:bg-gray-100">
                  <Printer className="h-5 w-5" />
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-6">
          {/* Keywords Section */}
          {!mcqPath && (
            <div className="rounded-xl bg-white shadow-sm">
              <button onClick={() => toggleSection("keywords")} className="flex w-full items-center gap-3 px-6 py-4 text-left">
                <div className="flex flex-1 items-center gap-3">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <div>
                    <div className="font-medium">Key-words</div>
                    <div className="text-sm text-gray-600">Core concepts</div>
                  </div>
                </div>
                {isSectionExpanded("keywords") ? (
                  <ChevronUp className="h-5 w-5 text-gray-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400" />
                )}
              </button>

              {isSectionExpanded("keywords") && (
                <div className="px-6 pb-6">
                  <div className="mb-4 flex justify-end gap-4">
                    <div className="rounded bg-green-50 px-3 py-1 text-sm text-green-600">Present</div>
                    <div className="rounded bg-red-50 px-3 py-1 text-sm text-red-600">Not present</div>
                  </div>

                  <div className="space-y-3">
                    {questionData?.analytics?.keywords.length > 0 ? (
                      questionData?.analytics?.keywords.map((keyword: any, index: number) => (
                        <div key={index} className={`rounded-lg p-4 ${keyword.status ? "bg-green-50" : "bg-red-50"}`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white font-medium">{index + 1}</div>
                              <span className="font-medium">{keyword.name}</span>
                            </div>
                            <div className={keyword.status ? "text-green-600" : "text-red-600"}>
                              {keyword.status ? "Present" : "Missing"}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-lg bg-gray-50 p-4 text-center text-gray-500">No keywords data available</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Suggestions Section */}
          <div className="rounded-xl bg-white shadow-sm">
            <button onClick={() => toggleSection("suggestions")} className="flex w-full items-center gap-3 px-6 py-4 text-left">
              <div className="flex flex-1 items-center gap-3">
                <Lightbulb className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium">Suggestions to improve</div>
                  <div className="text-sm text-gray-600">Enhancement Areas</div>
                </div>
              </div>
              {isSectionExpanded("suggestions") ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>

            {isSectionExpanded("suggestions") && (
              <div className="px-6 pb-6">
                <div className="space-y-4">
                  {questionData?.analytics?.ai_improvement_suggestions && questionData?.analytics?.ai_improvement_suggestions.length > 0 ? (
                    questionData?.analytics?.ai_improvement_suggestions.map((suggestion: string, index: number) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{suggestion}</p>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-lg bg-gray-50 p-4 text-center text-gray-500">No improvement suggestions available</div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Relevancy Section */}
          <div className="rounded-xl bg-white shadow-sm">
            <button onClick={() => toggleSection("relevancy")} className="flex w-full items-center gap-3 px-6 py-4 text-left">
              <div className="flex flex-1 items-center gap-3">
                <Target className="h-5 w-5 text-purple-600" />
                <div>
                  <div className="font-medium">Relevancy</div>
                  <div className="text-sm text-gray-600">Context Alignment</div>
                </div>
              </div>
              {isSectionExpanded("relevancy") ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>

            {isSectionExpanded("relevancy") && (
              <div className="px-6 pb-6">
                {Object.keys(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.educational_analytics || {}).length > 0 ? (
                  <ul className="space-y-2 pl-4 text-gray-700">
                    {Object.entries(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.educational_analytics || {}).map(
                      ([key, value]) => (
                        <li key={key} className="flex items-start gap-2">
                          <span className="text-sm font-bold">{key}:</span>
                          <span className="text-sm">{String(value)}</span>
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <div className="rounded-lg bg-gray-50 p-4 text-center text-gray-500">No educational analytics data available</div>
                )}
              </div>
            )}
          </div>

          {/* Approach Section */}
          <div className="rounded-xl bg-white shadow-sm">
            <button onClick={() => toggleSection("approach")} className="flex w-full items-center gap-3 px-6 py-4 text-left">
              <div className="flex flex-1 items-center gap-3">
                <Brain className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Approach</div>
                  <div className="text-sm text-gray-600">Problem-Solving Strategy</div>
                </div>
              </div>
              {isSectionExpanded("approach") ? (
                <ChevronUp className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-400" />
              )}
            </button>

            {isSectionExpanded("approach") && (
              <div className="px-6 pb-6">
                {Object.keys(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.personality_analytics || {}).length > 0 ? (
                  <ul className="whitespace-pre-wrap pl-4 text-gray-700">
                    {Object.entries(examAnalysis?.userLiveExam?.aiAnalytics?.[0]?.results?.analytics?.personality_analytics || {}).map(
                      ([key, value]) => (
                        <li key={key} className="mb-2 flex items-start gap-2">
                          <span className="text-sm font-bold">{key}:</span>
                          <span className="text-sm">{String(value)}</span>
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <div className="rounded-lg bg-gray-50 p-4 text-center text-gray-500">No personality analytics data available</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
