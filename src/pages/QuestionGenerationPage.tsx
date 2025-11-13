import { Button } from "@/components/ui/button";
import { useGetSubjectsQuery } from "@/redux/apiService/syllabusService";
import { BookOpen, Brain, CheckCircle, ClipboardCheck, Download, HelpCircle, RefreshCw, Target } from "lucide-react";
import { useState } from "react";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { useExamQuestionGenerationApiMutation, useExamTopicApiMutation } from "../redux/apiService/examApisService";

interface StreamingThought {
  id: string;
  content: string;
  isComplete: boolean;
}

interface Question {
  id: string;
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  marks: number;
  type: string;
  difficulty: string;
  reasoning?: string;
}

export function QuestionGenerationPage() {
  const itemsPerPage = 100;
  const [selectedQuestionType, setSelectedQuestionType] = useState<"MCQ" | "DESCRIPTIVE">("MCQ");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<"EASY" | "MEDIUM" | "HARD">("MEDIUM");
  const [generatedQuestions, setGeneratedQuestions] = useState<any>([]);
  const [error, setError] = useState<string | null>(null);
  const [thoughts, setThoughts] = useState<StreamingThought[]>([]);
  // const { data: subjectsData } = useExamSubjectApiQuery({});
  const { data: subjectsData } = useGetSubjectsQuery({ page: currentPage, limit: itemsPerPage });
  const [topicApi, { data: topicsData }] = useExamTopicApiMutation();
  const [questionGenerationApi, { isLoading: isQuestionGenerationLoading }] = useExamQuestionGenerationApiMutation();

  // Question Types
  const questionTypes = [
    {
      id: "MCQ",
      name: "Multiple Choice Questions",
      description: "Questions with multiple options and one correct answer"
    }
    // {
    //   id: 'descriptive',
    //   name: 'Descriptive Questions',
    //   description: 'Long-form questions requiring detailed answers'
    // },
    // {
    //   id: 'case-study',
    //   name: 'Case Study Based',
    //   description: 'Questions based on real-world scenarios'
    // }
  ] as const;

  const handleQuestionCountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= 50) {
      setQuestionCount(value);
    }
  };

  const handleGenerate = async () => {
    try {
      setError(null);
      let { data: allQuestions } = await questionGenerationApi({
        subjectId: selectedSubject,
        topicId: selectedTopic,
        noOfQuestions: questionCount,
        difficultyLevel: difficulty,
        examType: selectedQuestionType
      });
      setGeneratedQuestions(allQuestions);
    } catch (error) {
      console.error("Error generating questions:", error);
      setError("Failed to generate questions. Please try again.");
    }
  };

  const downloadQuestions = () => {
    const content = generatedQuestions?.exam?.questions?.response
      ?.map((q: any, index: any) => {
        let questionText = `${index + 1}. ${q.question} (${q.marks} marks)\n`;

        if (q.type === "MCQ" && q.options) {
          questionText += "\nOptions:\n" + q.options.map((opt: any, i: any) => `${String.fromCharCode(65 + i)}. ${opt}`).join("\n");
        }

        questionText += `\n\nCorrect Answer: ${q.correctAnswer}`;
        questionText += `\n\nExplanation: ${q.explanation}\n\n`;
        return questionText;
      })
      .join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedSubject}_${selectedTopic}_questions.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout>
      {isQuestionGenerationLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-6 text-center">
              <div className="relative mx-auto mb-6 h-24 w-24">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Brain className="h-12 w-12 animate-pulse text-[#094d88]" />
                </div>
                <div className="absolute inset-0">
                  <div className="h-full w-full animate-spin-slow rounded-full border-b-2 border-[#094d88]" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold">Generating Questions</h3>
              <p className="text-gray-600">Analyzing topic and crafting questions...</p>
            </div>

            {/* Chain of Thoughts */}
            {thoughts.length > 0 && (
              <div className="mb-6 rounded-lg bg-gray-50 p-4">
                <div className="mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-[#094d88]" />
                  <span className="font-medium">Chain of Thoughts</span>
                </div>
                <div className="space-y-3 text-sm">
                  {thoughts.map((thought: any) => (
                    <div key={thought.id} className="flex items-start gap-2">
                      <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#094d88]/10">
                        <span className="font-medium text-[#094d88]">{parseInt(thought.id.split("-")[1])}</span>
                      </div>
                      <div className="min-h-[48px] flex-1 rounded-lg bg-white p-3 shadow-sm">
                        <span className="inline">
                          {thought.content}
                          {!thought.isComplete && <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-[#094d88]" />}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Progress Indicators */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <div className="animate-spin">
                  <RefreshCw className="h-4 w-4" />
                </div>
                <span>Generating {questionCount} questions...</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span>Difficulty: {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Question Generation</h1>
            <p className="text-gray-600">Generate custom questions for your study needs</p>
          </div>
          <div className="flex gap-4">
            <Button
              onClick={() => {
                setGeneratedQuestions([]);
                setSelectedSubject("");
                setSelectedTopic("");
                setSelectedQuestionType("MCQ");
              }}
              variant="outline"
              size="lg"
              textSize="md"
            >
              <RefreshCw className="h-4 w-4" />
              Reset
            </Button>
            <Button
              onClick={handleGenerate}
              disabled={!selectedQuestionType || !selectedSubject || !selectedTopic || isQuestionGenerationLoading}
              variant="secondary"
              size="lg"
              textSize="md"
            >
              {isQuestionGenerationLoading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <ClipboardCheck className="h-4 w-4" />
                  Generate Questions
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold">Settings</h2>
          <div className="space-y-4">
            {/* Question Type Selection */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">Question Type</label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {questionTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedQuestionType(type.id)}
                    className={`rounded-xl border-2 p-4 transition-all ${
                      selectedQuestionType === type.id ? "border-[#094d88] bg-[#094d88]/5" : "border-gray-200 hover:border-[#10ac8b]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          selectedQuestionType === type.id ? "bg-[#094d88] text-white" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium">{type.name}</div>
                        <div className="text-sm text-gray-600">{type.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Subject and Topic Selection */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => {
                    setSelectedSubject(e.target.value);
                    setSelectedTopic("");
                    topicApi({ subjectId: e.target.value });
                  }}
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
                >
                  {subjectsData && subjectsData?.data?.rows?.length > 0 ? (
                    <>
                      <option value="" disabled>
                        Select Subject
                      </option>
                      {subjectsData &&
                        subjectsData?.data?.rows?.map((subject) => (
                          <option key={subject.subjectId} value={subject.subjectId}>
                            {subject.name}
                          </option>
                        ))}
                    </>
                  ) : (
                    <option value="" disabled>
                      No subjects found
                    </option>
                  )}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Topic</label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  disabled={!selectedSubject}
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50"
                >
                  {topicsData && topicsData?.length > 0 ? (
                    <>
                      <option value="" disabled>
                        Select Topic
                      </option>
                      {topicsData?.map((topic) => (
                        <option key={topic.id} value={topic.id}>
                          {topic.name}
                        </option>
                      ))}
                    </>
                  ) : (
                    <option value="" disabled>
                      No topics found
                    </option>
                  )}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Number of Questions</label>
              <input
                type="number"
                min="1"
                max="50"
                value={questionCount.toString()}
                onChange={handleQuestionCountChange}
                className="w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 focus:ring-opacity-50"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-2">
                {["EASY", "MEDIUM", "HARD"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level as "EASY" | "MEDIUM" | "HARD")}
                    className={`rounded-lg py-2 text-sm font-medium transition-colors ${
                      difficulty === level ? "bg-[#094d88] text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Generated Questions */}
        <div className="rounded-xl bg-white shadow-sm">
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Generated Questions</h2>
              {generatedQuestions?.exam?.questions?.response?.length > 0 && (
                <button
                  onClick={downloadQuestions}
                  className="flex items-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]"
                >
                  <Download className="h-4 w-4" />
                  Download
                </button>
              )}
            </div>
          </div>

          <div className="p-6">
            {error && (
              <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-red-700">
                <HelpCircle className="h-5 w-5" />
                {error}
              </div>
            )}

            {generatedQuestions && generatedQuestions?.exam?.questions?.response?.length === 0 ? (
              <div className="py-12 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#094d88]/10 text-[#094d88]">
                  <Brain className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-lg font-medium text-gray-900">No Questions Generated</h3>
                <p className="text-gray-600">Configure your preferences and click Generate to create questions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {generatedQuestions?.exam?.questions?.response?.map((question: any, index: any) => (
                  <div key={question.id} className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex-1">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-600">Question {index + 1}</span>
                        </div>
                        <p className="text-gray-900">{question.question}</p>
                      </div>
                    </div>
                    {question.options && (
                      <div className="mb-4 space-y-2">
                        {question.options.map((option: any, optIndex: number) => (
                          <div
                            key={optIndex}
                            className={`rounded-lg border-2 p-3 ${
                              optIndex === Number(question.correct_answer) ? "border-green-600 bg-green-50" : "border-gray-200 bg-white"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                                  optIndex === Number(question.correct_answer)
                                    ? "border-green-600 text-green-600"
                                    : "border-gray-300 text-gray-500"
                                }`}
                              >
                                {String.fromCharCode(65 + optIndex)}
                              </div>
                              <span>{option}</span>
                              {optIndex === Number(question.correct_answer) && <CheckCircle className="ml-auto h-4 w-4 text-green-600" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Show answer for descriptive and case study questions */}
                    {(question.type === "DESCRIPTIVE" || question.type === "case-study") && (
                      <div className="mt-4 rounded-lg bg-green-50 p-4">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="mt-1 h-4 w-4 text-green-600" />
                          <div>
                            <p className="font-medium text-green-900">Model Answer:</p>
                            <p className="mt-1 whitespace-pre-wrap text-green-800">{question.correctAnswer}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Show explanation and reasoning */}
                    <div className="mt-4 rounded-lg bg-[#094d88]/5 p-4">
                      <div className="flex items-start gap-2">
                        <Brain className="mt-1 h-4 w-4 text-[#094d88]" />
                        <div>
                          <p className="font-medium text-[#094d88]">Explanation:</p>
                          <p className="mt-1 text-[#094d88]">{question.explanation}</p>
                        </div>
                      </div>
                    </div>

                    {question.reasoning && (
                      <div className="mt-4 rounded-lg bg-[#094d88]/5 p-4">
                        <div className="flex items-start gap-2">
                          <Brain className="mt-1 h-4 w-4 text-[#094d88]" />
                          <div>
                            <p className="font-medium text-[#094d88]">Question Design Reasoning:</p>
                            <p className="mt-1 text-[#094d88]">{question.reasoning}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
