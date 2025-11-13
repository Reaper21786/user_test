import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/pagination";
import {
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
import {
  AlertCircle,
  Brain,
  CheckCircle,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Lightbulb,
  RefreshCw,
  Scan,
  Target,
  Upload,
  XCircle
} from "lucide-react";
import { useEffect, useState } from "react";
import { Bar, Radar } from "react-chartjs-2";
import { pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import { useNavigate } from "react-router-dom";
import { PDFViewer } from "../components/PDFViewer";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { useOcrExamPaperQuery, useOcrExamPaperUploadMutation } from "../redux/apiService/ocrApisService";
import { EVALUATION_STATUS } from "../utils/Constants";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, RadialLinearScale, PointElement, LineElement, Filler);

type ExamPaper = {
  id: string;
  studentName: string;
  subject: string;
  uploadDate: string;
  status: "pending" | "correcting" | "completed" | "error";
  score?: number;
  totalMarks: number;
  feedback?: string;
  aiAnalysis?: {
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
    confidenceScore: number;
    keywordAnalysis?: {
      keyword: string;
      present: boolean;
    }[];
    detailedScoring?: {
      accuracy: number;
      completeness: number;
      relevance: number;
      presentation: number;
    };
  };
  questionWiseAnalysis?: Array<{
    questionNumber: number;
    score: number;
    feedback: string;
    improvement: string;
  }>;
};

type AIProcessingStatus = {
  stage: "uploading" | "processing" | "analyzing" | "complete" | "error";
  progress: number;
  message: string;
};

type OcrRow = {
  ai_analytics: string | null;
  answersheet_url: string | null;
  created_at: string;
  description: string;
  exam_type: string;
  end_time: string;
  start_time: string;
  exam_date: string;
  id: string;
  is_negative_marks: number;
  name: string;
  negative_marks: number;
  passing_marks: number;
  process_status: string | null;
  round_off_marks: number;
  show_score: number;
  status: string;
  score: string;
  total_marks: number;
  total_questions: number;
  updated_at: string;
  total_sets: number;
};
type OCRDATA = {
  rows: OcrRow[];
  count: number;
  totalPapers: number;
  corrected: number;
  pending: number;
  avgScore: number;
};

const limit = 10;
// Set workerSrc for pdfjs
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;



export function ExamCorrectionPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedExamId, setSelectedExamId] = useState<string>("");
  const [processingStatus, setProcessingStatus] = useState<AIProcessingStatus | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedSet, setSelectedSet] = useState<number | null>(null);
  const [totalSets, setTotalSets] = useState<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("DESCRIPTIVE");
  const [analysisResults, setAnalysisResults] = useState<{
    score: number;
    feedback: string;
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
    keywordAnalysis?: {
      keyword: string;
      present: boolean;
    }[];
  } | null>(null);
  const {
    data: ocrData,
    isLoading: isOcrLoading,
    error: ocrError,
    refetch
  } = useOcrExamPaperQuery({
    page: currentPage,
    limit,
    search: searchTerm,
    filter: filterType
  }) as {
    data: OCRDATA;
    isLoading: boolean;
    error: any;
    refetch: () => Promise<any>;
  };
  const [ocrExamPaperUpload] = useOcrExamPaperUploadMutation();

  const [showAnswersheetModal, setShowAnswersheetModal] = useState(false);
  const [selectedAnswersheetUrl, setSelectedAnswersheetUrl] = useState<string | null>(null);
  console.log(ocrData, "ORC DATA");

  const handleFilePreview = (file: File) => {
    if (file.type === "application/pdf") {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      alert("Please upload a PDF file");
      setSelectedFile(null);
    }
  };

  const processDocument = async (file: File, examId: string) => {
    setProcessingStatus({
      stage: "uploading",
      progress: 0,
      message: "Uploading document..."
    });

    try {
      if (file.type !== "application/pdf") {
        throw new Error("Only PDF files are supported");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("liveExamId", examId);
      formData.append("imageUrls", "");
      formData.append("set", selectedSet?.toString() || "");

      setProcessingStatus({
        stage: "processing",
        progress: 30,
        message: "Processing document content..."
      });

      if (isOcrLoading) {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      if (ocrError) {
        throw new Error("Error loading OCR data");
      }
      // setProcessingStatus({
      //   stage: "analyzing",
      //   progress: 60,
      //   message: "Analyzing answers..."
      // });
      const analysis = await ocrExamPaperUpload(formData);
      // const analysis = await analyzeExamPaper("PDF content would be here", subject, totalMarks);
      // setAnalysisResults(analysis);

      setProcessingStatus({
        stage: "complete",
        progress: 100,
        message: "Analysis complete!"
      });
      setTimeout(() => {
        setShowUploadModal(false);
        setProcessingStatus(null);
      }, 1000);
    } catch (error) {
      console.error("Error processing document:", error);
      setProcessingStatus({
        stage: "error",
        progress: 0,
        message: "Error processing document"
      });
      throw error;
    }
  };

  useEffect(() => {
    if (isOcrLoading) {
      console.log("Loading OCR data...");
    }
  }, [isOcrLoading]);

  useEffect(() => {
    if (ocrError) {
      console.error("OCR Error:", ocrError);
    }
  }, [ocrError]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Please upload a PDF file");
        return;
      }
      setSelectedFile(file);
      handleFilePreview(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    try {
      await processDocument(selectedFile, selectedExamId);
      setIsUploading(false);
      setShowUploadModal(false);
      setSelectedFile(null);
    } catch (error) {
      console.error("Error uploading file:", error);
      setIsUploading(false);
    }
  };

  // Chart data for keyword analysis
  const keywordData = {
    labels: ["Required Keywords", "Present Keywords", "Missing Keywords"],
    datasets: [
      {
        label: "Keyword Analysis",
        data: [20, 15, 5],
        backgroundColor: ["rgba(9, 77, 136, 0.8)", "rgba(16, 172, 139, 0.8)", "rgba(239, 68, 68, 0.8)"]
      }
    ]
  };

  // Chart data for scoring metrics
  const scoringMetrics = {
    labels: ["Accuracy", "Completeness", "Relevance", "Presentation"],
    datasets: [
      {
        label: "Score Distribution",
        data: [85, 75, 90, 80],
        backgroundColor: "rgba(9, 77, 136, 0.2)",
        borderColor: "rgb(9, 77, 136)",
        borderWidth: 2,
        fill: true
      }
    ]
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Exam Paper Correction</h1>
            <p className="text-gray-600">AI-powered exam paper evaluation and feedback</p>
          </div>

          <Button onClick={() => refetch()} variant="outline" size="sm" className="flex items-center gap-2" disabled={isOcrLoading}>
            <RefreshCw className="h-4 w-4" />
            <span>Refresh</span>
          </Button>
        </div>

        {/* Global Upload Info */}
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-medium text-blue-900">Important Upload Information</h3>
              <p className="mt-1 text-sm text-blue-700">
                You can upload your answer sheet from the <strong>start time</strong> of the exam until <strong>15 minutes</strong> after the exam ends. 
                Please ensure your PDF file is clear and complete before uploading. 
                Late submissions will not be accepted.
              </p>
            </div>
          </div>
        </div>

        {/* Processing Status */}
        {processingStatus && (
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                  processingStatus.stage === "error" ? "bg-red-100 text-red-600" : "bg-[#094d88]/10 text-[#094d88]"
                }`}
              >
                {processingStatus.stage === "uploading" && <Upload className="h-6 w-6" />}
                {processingStatus.stage === "processing" && <Scan className="h-6 w-6" />}
                {processingStatus.stage === "analyzing" && <Brain className="h-6 w-6" />}
                {processingStatus.stage === "complete" && <CheckCircle className="h-6 w-6" />}
                {processingStatus.stage === "error" && <AlertCircle className="h-6 w-6" />}
              </div>
              <div className="flex-1">
                <div className="mb-2 flex justify-between">
                  <span className="font-medium">{processingStatus.message}</span>
                  <span>{processingStatus.progress}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#094d88] transition-all duration-300"
                    style={{ width: `${processingStatus.progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#094d88]/10 text-[#094d88]">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Papers</p>
                <p className="text-2xl font-bold text-gray-900">{ocrData?.totalPapers || 0}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#10ac8b]/10 text-[#10ac8b]">
                <CheckCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Corrected</p>
                <p className="text-2xl font-bold text-gray-900">{ocrData?.corrected || 0}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#094d88]/10 text-[#094d88]">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">{ocrData?.pending || 0}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#094d88]/10 text-[#094d88]">
                <Target className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg. Score</p>
                <p className="text-2xl font-bold text-gray-900">{Number(ocrData?.avgScore || 0).toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Results */}
        {false && (
          <div className="mb-6 rounded-xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Analysis Results</h2>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#094d88]">{"analysisResults.score"}%</span>
                <span className="text-sm text-gray-600">Overall Score</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Keyword Analysis */}
              <div>
                <h3 className="mb-4 font-medium text-gray-900">Keyword Analysis</h3>
                <div className="space-y-3">
                  {analysisResults?.keywordAnalysis?.map((keyword, index) => (
                    <div key={index} className="flex items-center justify-between rounded-lg bg-gray-50 p-3">
                      <span className="font-medium">{keyword.keyword}</span>
                      {keyword.present ? <CheckCircle className="h-5 w-5 text-green-600" /> : <XCircle className="h-5 w-5 text-red-600" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths and Weaknesses */}
              <div className="space-y-4">
                <div>
                  <h3 className="mb-2 font-medium text-gray-900">Strengths</h3>
                  <div className="space-y-2">
                    {analysisResults?.strengths.map((strength, index) => (
                      <div key={index} className="flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-600">
                        <CheckCircle className="h-4 w-4 flex-shrink-0" />
                        <span>{strength}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 font-medium text-gray-900">Areas for Improvement</h3>
                  <div className="space-y-2">
                    {analysisResults?.weaknesses.map((weakness, index) => (
                      <div key={index} className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-600">
                        <AlertCircle className="h-4 w-4 flex-shrink-0" />
                        <span>{weakness}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div>
                <h3 className="mb-4 font-medium text-gray-900">Keyword Distribution</h3>
                <div className="h-64">
                  <Bar
                    data={keywordData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: {
                          beginAtZero: true
                        }
                      }
                    }}
                  />
                </div>
              </div>

              <div>
                <h3 className="mb-4 font-medium text-gray-900">Scoring Metrics</h3>
                <div className="h-64">
                  <Radar
                    data={scoringMetrics}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        r: {
                          beginAtZero: true,
                          max: 100
                        }
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="mt-6">
              <h3 className="mb-4 font-medium text-gray-900">Improvement Suggestions</h3>
              <div className="rounded-lg bg-[#094d88]/5 p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Brain className="h-5 w-5 text-[#094d88]" />
                  <span className="font-medium text-[#094d88]">AI Recommendations</span>
                </div>
                <div className="space-y-3">
                  {analysisResults?.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#094d88]/10">
                        <span className="text-sm font-medium text-[#094d88]">{index + 1}</span>
                      </div>
                      <span className="text-[#094d88]">{suggestion}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Papers List */}
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          {isOcrLoading ? (
            <EmptyState type="loading" title="Loading papers..." />
          ) : ocrError ? (
            <EmptyState type="error" title="Error loading papers" errorMessage={ocrError?.message} />
          ) : !ocrData?.rows || ocrData.rows.length === 0 ? (
            <EmptyState type="empty" title="No papers found" description="Upload a paper to get started" />
          ) : (
            <div className="divide-y divide-gray-200">
              {ocrData.rows.map((paper: OcrRow, index: number) => (
                <div key={index} className="p-6 transition-colors hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{paper.name}</h3>
                        <div className="my-2 flex items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                              paper.exam_type === "DESCRIPTIVE"
                                ? "bg-[#10ac8b]/10 text-[#10ac8b]"
                                : paper.status === "in_progress"
                                  ? "bg-[#094d88]/10 text-[#094d88]"
                                  : "bg-[#094d88]/10 text-[#094d88]"
                            }`}
                          >
                            {paper?.exam_type?.charAt(0).toUpperCase() + paper?.exam_type?.slice(1)}
                          </span>
                          {paper.start_time && paper.end_time ? (
                            <span className="inline-flex items-center gap-1 text-yellow-600">
                              <Clock className="h-4 w-4" />
                              {(() => {
                                // Validate time format (HH:mm:ss)
                                const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/;
                                if (!timeRegex.test(paper.start_time) || !timeRegex.test(paper.end_time)) {
                                  return "Invalid time format";
                                }

                                const startTime = new Date(`2000-01-01T${paper.start_time}`);
                                const endTime = new Date(`2000-01-01T${paper.end_time}`);

                                // Handle case where end time is on the next day
                                if (endTime < startTime) {
                                  endTime.setDate(endTime.getDate() + 1);
                                }

                                const diffInMinutes = Math.round((endTime.getTime() - startTime.getTime()) / (1000 * 60));

                                if (diffInMinutes >= 60) {
                                  const hours = Math.floor(diffInMinutes / 60);
                                  const minutes = diffInMinutes % 60;
                                  return `${hours} ${hours === 1 ? "Hour" : "Hours"}${minutes > 0 ? ` ${minutes} Minutes` : ""}`;
                                }
                                return `${diffInMinutes} Minutes`;
                              })()}
                            </span>
                          ) : (
                            ""
                          )}
                          {paper.total_questions && (
                            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium`}>
                              {/* {getStatusIcon(paper.status)} */}
                              Total Questions:
                              <span>{paper.total_questions}</span>
                            </span>
                          )}
                        </div>

                        <div className="mt-1 flex items-center gap-4">
                          <span className="text-sm text-gray-600">
                            <span className="font-medium">Description:</span>{" "}
                            <span className="min-w-[200px] max-w-[200px]">{paper.description}</span>
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-4">
                          <span className="min-w-[200px] max-w-[200px] text-sm text-gray-600">
                            <span className="font-medium">Start Date:</span>{" "}
                            {paper.exam_date
                              ? new Date(paper.exam_date).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "long",
                                  year: "numeric"
                                })
                              : "-"}
                          </span>
                          <span className="min-w-[200px] max-w-[200px] text-sm text-gray-600">
                            <span className="font-medium">Start Time:</span>{" "}
                            {paper.start_time
                              ? new Date(`2000-01-01T${paper.start_time}`).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit"
                                })
                              : "-"}
                          </span>

                        <span className="min-w-[200px] max-w-[200px] text-sm text-gray-600">
                          <span className="font-medium">End Time:</span>{" "}
                          {paper.end_time
                            ? new Date(`2000-01-01T${paper.end_time}`).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit"
                              })
                            : "-"}
                        </span>
                        </div>
                        {false && (
                          <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-lg bg-green-50 p-3">
                              <div className="mb-2 text-sm font-medium text-green-800">Strengths</div>
                              <ul className="space-y-1 text-sm text-green-700">
                                {["1", "2", "3"].map((strength: any, i: any) => (
                                  <li key={i} className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4" />
                                    {strength}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="rounded-lg bg-yellow-50 p-3">
                              <div className="mb-2 text-sm font-medium text-yellow-800">Areas for Improvement</div>
                              <ul className="space-y-1 text-sm text-yellow-700">
                                {["1", "2", "3"].map((weakness: any, i: any) => (
                                  <li key={i} className="flex items-center gap-2">
                                    <Lightbulb className="h-4 w-4" />
                                    {weakness}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                        {false && (
                          <div className="grid grid-cols-4 gap-4">
                            <div className="rounded-lg bg-gray-50 p-3">
                              <div className="text-sm capitalize text-gray-600">Accuracy</div>
                              <div className="font-medium">90%</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        {paper?.answersheet_url && paper?.process_status === EVALUATION_STATUS.SUBMITTED && (
                          <>
                            <Button
                              onClick={() => {
                                setSelectedAnswersheetUrl(paper.answersheet_url);
                                setShowAnswersheetModal(true);
                              }}
                              variant="outline"
                              size="sm"
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              Answersheet
                            </Button>
                            <div className="text-sm text-gray-600">Result Pending</div>
                          </>
                        )}
                        {paper?.answersheet_url && paper?.process_status === EVALUATION_STATUS.ERROR && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="group relative">
                              <AlertCircle className="h-4 w-4 cursor-help text-yellow-500" />
                              <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 group-hover:block">
                                <div className="whitespace-wrap min-w-[200px] rounded bg-gray-900 px-2 py-1 text-center text-xs text-white">
                                  Your result is being processed. Please contact support for assistance.
                                </div>
                                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-900"></div>
                              </div>
                            </div>
                            <span>Result not available</span>
                          </div>
                        )}
                        {paper?.answersheet_url && paper?.process_status === EVALUATION_STATUS.PROCESSING && (
                          <div className="flex flex-col items-end gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-2md font-semibold text-gray-700">Processing</span>
                              <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                              </span>
                            </div>
                           
                            <div className="text-xs text-gray-500">Your answersheet is being processed. Please wait...</div>
                          </div>
                        )}
                       
                        {paper?.answersheet_url && paper?.process_status === EVALUATION_STATUS.COMPLETED && (
                          <>
                            <div className="text-2xl font-bold text-gray-900">
                              {paper?.score}/{paper?.total_marks}
                            </div>
                            <div className="text-sm text-gray-600">Score</div>
                          </>
                        )}
                        {!paper?.answersheet_url && paper?.examStatus === EVALUATION_STATUS.STARTED && (
                          <Button
                            onClick={() => {
                              setShowUploadModal(true);
                              setSelectedExamId(paper.id);
                              setTotalSets(paper.total_sets);
                            }}
                            variant="secondary"
                            title="Upload Paper"
                          >
                            <Upload className="h-4 w-4" />
                            Upload Paper
                          </Button>
                        )}
                        {!paper?.answersheet_url && paper?.examStatus === EVALUATION_STATUS.NOT_STARTED && (
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <div className="group relative">
                              <Clock className="h-4 w-4 cursor-help text-blue-500" />
                              <div className="absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 group-hover:block">
                                <div className="whitespace-wrap min-w-[200px] rounded bg-gray-900 px-2 py-1 text-center text-xs text-white">
                                  Exam hasn't started yet. Upload will be available once the exam begins.
                                </div>
                                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-900"></div>
                              </div>
                            </div>
                            <span>Exam not started</span>
                          </div>
                        )}
                    
                      </div>
                      {paper?.answersheet_url && paper?.show_score === 1 && (
                        <button
                          onClick={() => navigate(`/discriptive-exam/${paper.id}`)}
                          className="rounded-lg p-2 transition-colors hover:bg-gray-100"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {ocrData && <Pagination currentPage={currentPage} totalPages={Math.ceil(ocrData.count / limit)} onPageChange={setCurrentPage} />}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-xl rounded-xl bg-white p-6">
            <h3 className="mb-6 text-xl font-semibold">Upload Exam Paper</h3>
            <div className="space-y-6">
              <div className="rounded-xl border-2 border-dashed border-gray-200 p-6 text-center">
                <input type="file" accept="application/pdf" onChange={handleFileChange} className="hidden" id="file-upload" />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <Upload className="h-6 w-6" />
                  </div>
                  <p className="mb-2 text-sm text-gray-600">{selectedFile ? selectedFile.name : "Drag and drop or click to upload"}</p>
                  <p className="text-xs text-gray-500">Supported format: PDF files only</p>
                </label>
              </div>
              <div className="mt-4">
                <label className="mb-1 block text-sm font-medium text-gray-700">Set</label>
                <input
                  type="number"
                  name="set"
                  min={1}
                  max={totalSets || 1}
                  className="w-full rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value >= 1 && value <= (totalSets || 1)) {
                      setSelectedSet(value);
                    }
                  }}
                  value={selectedSet || ""}
                  placeholder="Enter set number"
                />
                <p className="mt-1 text-sm text-gray-500">
                  {totalSets === 1
                    ? "This exam has only one set available"
                    : totalSets === 2
                      ? "Choose between Set 1 or Set 2"
                      : totalSets
                        ? `Select any set from 1 to ${totalSets}`
                        : "Please wait while we load the available sets..."}
                </p>
              </div>

              {/* File Preview */}
              {selectedFile && previewUrl && (
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-medium">Document Preview</h4>
                    <div className="flex items-center gap-2">
                      <button onClick={() => setShowPreview(true)} className="rounded-lg p-2 transition-colors hover:bg-gray-100">
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white">
                    <PDFViewer
                      url={previewUrl}
                      onClose={() => {
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                      isModal={false}
                      className="h-full w-full"
                    />
                  </div>
                </div>
              )}

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select
                  name="subject"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  <option value="">Select Subject</option>
                  <option value="polity">Indian Polity</option>
                  <option value="economics">Economics</option>
                  <option value="geography">Geography</option>
                  <option value="history">History</option>
                </select>
              </div> */}

              {/* <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
                <input
                  type="number"
                  name="totalMarks"
                  min="0"
                  max="1000"
                  className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                  placeholder="Enter total marks"
                />
              </div> */}

              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    setShowUploadModal(false);
                    setSelectedFile(null);
                    setPreviewUrl(null);
                  }}
                  variant="outline"
                  size="lg"
                  className="w-full"
                >
                  Cancel
                </Button>
                <Button onClick={handleUpload} disabled={!selectedFile || isUploading} size="lg" className="w-full">
                  {isUploading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Upload
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && previewUrl && <PDFViewer url={previewUrl} onClose={() => setShowPreview(false)} isModal={true} />}

      {/* Answersheet Modal */}
      {showAnswersheetModal && selectedAnswersheetUrl && (
        <PDFViewer url={selectedAnswersheetUrl} onClose={() => setShowAnswersheetModal(false)} isModal={true} />
      )}
    </DashboardLayout>
  );
}
