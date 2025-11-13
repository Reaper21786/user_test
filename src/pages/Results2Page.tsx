// Results2Page.tsx - COMMENTED OUT - Analytics integrated into ExamViewPage
// This file is kept for reference but not used to prevent duplicate analytics

// All original code has been moved to ExamViewPage for better UX
// Original analytics functionality is now available in the main exam view

// Placeholder component to prevent import errors
export function Results2Page() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Removed</h1>
        <p className="text-gray-600">Analytics have been integrated into the main exam view page.</p>
        <p className="text-sm text-gray-500 mt-2">Please use the Analytics tab in the exam results page.</p>
      </div>
    </div>
  );
}
// import BackButton from "@/components/BackButton";
// import { EmptyState } from "@/components/ui/EmptyState";
// import Select from "@/components/ui/Select";
// import { useExamGraphsMutation, useExamLiveQuestionGenerationApiQuery } from "@/redux/apiService/examApisService";
// import { useProfileGetQuery } from "@/redux/apiService/userProfileApisService";
// import {
//   ArcElement,
//   BarElement,
//   CategoryScale,
//   Chart as ChartJS,
//   Filler,
//   Legend,
//   LinearScale,
//   LineElement,
//   PointElement,
//   RadialLinearScale,
//   Title,
//   Tooltip
// } from "chart.js";
// import html2pdf from "html2pdf.js";
// import { Download, RefreshCcw, SortAsc } from "lucide-react";
// import { useEffect, useState } from "react";
// import { Bar, Line, Pie } from "react-chartjs-2";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { ResultsAssessmentTransition } from "../components/ResultsAssessmentTransition";
// import { DashboardLayout } from "../layouts/DashboardLayout";
// import jsPDF from "jspdf";
// import html2canvas from "html2canvas";

// // Register ChartJS components
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   ArcElement,
//   RadialLinearScale,
//   Title,
//   Tooltip,
//   Legend,
//   Filler
// );

// interface Topic {
//   name: string;
//   percentage: number;
// }

// interface SubjectAnalysis {
//   subject: string;
//   percentage: number;
//   topics: Topic[];
// }

// interface ConfidenceAnalysis {
//   accurate: number;
//   overconfident: number;
//   underconfident: number;
// }

// const page = 1;
// const limit = 100;

// export function Results2Page() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const isPerformance = location?.pathname?.includes("performance");
//   const { examId } = useParams();
//   const { data: userData } = useProfileGetQuery({});
//   const [examGraphsData, setExamGraphsData] = useState<any>(null);
//   const [liveExamTrends, setLiveExamTrends] = useState<any>(null);
//   const [topicAnalysis, setTopicAnalysis] = useState<any>(null);
//   const [showLoading, setShowLoading] = useState(true);
//   const [examGraphs] = useExamGraphsMutation();
//   const { data: examResultsData, isFetching: isExamResultsFetching } = useExamLiveQuestionGenerationApiQuery({
//     limit,
//     page,
//     search: "",
//     status: "ENDED"
//   });
//   const [showLegend, setShowLegend] = useState(false);
//   const [selectedFilter, setSelectedFilter] = useState("");
//   const [selectedExamId, setSelectedExamId] = useState("all");
//   const filterOptions = [
//     { value: "7d", label: "1W" },
//     { value: "1m", label: "1M" },
//     { value: "6m", label: "6M" },
//     { value: "", label: "ALL" }
//   ];

//   const examGraphApiData = async ({ examId, liveExamId, filter }: { examId: string; liveExamId?: string; filter?: string }) => {
//     setShowLoading(true);
//     try {
//       const res = await examGraphs({ examId, liveExamId, filter });
//       setExamGraphsData(res?.data);
//       setLiveExamTrends(res?.data?.liveExamTrends);
//       setTopicAnalysis(res?.data?.topicAnalysis);
//     } catch (error) {
//     } finally {
//       setShowLoading(false);
//     }
//   };
//   useEffect(() => {
//     if (userData?.examTarget?.id) {
//       if (selectedExamId === "all" && isPerformance) {
//         examGraphApiData({ examId: userData?.examTarget?.id, filter: selectedFilter });
//       } else {
//         examGraphApiData({ examId: userData?.examTarget?.id, liveExamId: examId, filter: selectedFilter });
//       }
//     }
//   }, [examId, userData?.examTarget?.id, selectedFilter, selectedExamId]);

//   const handleLoadingComplete = () => {
//     setShowLoading(false);
//   };

//   const handleExportPDF = async () => {
//     // Hide elements with .no-print
//     const noPrintEls = document.querySelectorAll(".no-print");
//     const prevDisplay: string[] = [];
//     noPrintEls.forEach((el: any, idx: number) => {
//       prevDisplay[idx] = el.style.display;
//       el.style.display = "none";
//     });

//     // List your section IDs in the order you want them in the PDF
//     const sectionIds = ["pdf-section-header", "pdf-section-time", "pdf-section-insights"];

//     const pdf = new jsPDF({
//       orientation: "landscape",
//       unit: "pt",
//       format: "a4"
//     });

//     for (let i = 0; i < sectionIds.length; i++) {
//       const section = document.getElementById(sectionIds[i]);
//       if (!section) continue;

//       // Use html2canvas to render the section
//       const canvas = await html2canvas(section, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: "#fff"
//       });
//       const imgData = canvas.toDataURL("image/jpeg", 1.0);

//       // Calculate width/height to fit A4 landscape
//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = pdf.internal.pageSize.getHeight();
//       const imgWidth = canvas.width;
//       const imgHeight = canvas.height;
//       const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
//       const imgX = 0;
//       const imgY = 0;
//       const imgW = imgWidth * ratio;
//       const imgH = imgHeight * ratio;

//       if (i > 0) pdf.addPage();
//       pdf.addImage(imgData, "JPEG", imgX, imgY, imgW, imgH);
//     }

//     pdf.save("exam-results.pdf");

//     // Restore .no-print elements
//     noPrintEls.forEach((el: any, idx: number) => {
//       el.style.display = prevDisplay[idx];
//     });
//   };

//   if (showLoading) {
//     return <ResultsAssessmentTransition onComplete={handleLoadingComplete} />;
//   }

//   return (
//     <DashboardLayout>
//       <div className="space-y-6" id="pdf-section-header">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-6">
//             {!isPerformance && <BackButton onClick={() => navigate(`/mcq-exam/${examId}`)} iconOnly className="no-print" />}
//             <div>
//               {isPerformance ? (
//                 <h1 className="text-2xl font-bold text-gray-900">Test Results</h1>
//               ) : (
//                 <h1 className="text-2xl font-bold text-gray-900">{examGraphsData?.liveExamData?.name || "Test Results"}</h1>
//               )}
//               <p className="text-gray-600">View exam details and student responses</p>
//             </div>
//           </div>
//           <div className="no-print flex gap-4">
//             <button
//               onClick={handleExportPDF}
//               className="flex items-center gap-2 rounded-lg bg-[#10ac8b] px-4 py-2 text-white transition-colors hover:bg-[#094d88]"
//             >
//               <Download className="h-4 w-4" />
//               <span>Export</span>
//             </button>
//             <button
//               onClick={() => examGraphApiData({ examId: userData?.examTarget?.id || "", liveExamId: examId || "" })}
//               className="flex items-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]"
//             >
//               <RefreshCcw className="h-4 w-4" />
//               <span>Refresh</span>
//             </button>
//           </div>
//         </div>

//         {/* Exam Summary */}

//         {isPerformance && (
//           <div className="flex flex-col rounded-xl bg-white p-4 shadow-sm">
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-medium text-gray-600">Select Other Exam</p>
//               <Select
//                 className="max-w-[250px] rounded-lg border border-gray-200 px-3 py-2 text-sm"
//                 value={selectedExamId}
//                 name="examId"
//                 options={[
//                   { label: "Select Exam", value: "all" },
//                   ...examResultsData?.rows?.map((exam: any) => ({
//                     label: exam?.name,
//                     value: exam?.id
//                   }))
//                 ]}
//                 onChange={(e) => {
//                   setSelectedExamId(e.target.value);
//                   if (e.target.value === "all") {
//                     navigate(`/performance`);
//                   } else {
//                     navigate(`/performance/${e.target.value}`);
//                   }
//                 }}
//               />
//             </div>
//           </div>
//         )}
//         {/* id="pdf-section-overview" */}
//         {/* Score Overview */}
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
//           {/* Overall Performance */}
//           <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
//             <p className="text-sm font-medium text-gray-600">Overall Performance</p>
//             <div className="mt-4 flex items-center justify-between">
//               <div>
//                 <p className="text-3xl font-bold text-gray-900">
//                   {Number(examGraphsData?.examSummary?.averagePercentage || 0).toFixed(1)}%
//                 </p>
//                 <div className="mt-1 flex items-center">
//                   <span
//                     className={`mr-1 text-xs font-semibold ${examGraphsData?.examSummary?.averagePercentage >= examGraphsData?.examSummary?.last30DaysAveragePercentage ? "text-red-500" : "text-green-600"}`}
//                   >
//                     {examGraphsData?.examSummary?.averagePercentage >= examGraphsData?.examSummary?.last30DaysAveragePercentage ? "▼" : "▲"}
//                     {Number(examGraphsData?.examSummary?.last30DaysAveragePercentage || 0).toFixed(1)}%
//                   </span>
//                   <span className="text-xs text-gray-500">vs last month</span>
//                 </div>
//               </div>
//               {/* <div className="w-24">
//                 <Line
//                   data={{
//                     labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
//                     datasets: [
//                       {
//                         label: "Performance",
//                         data: [75, 77, 78, 78.5],
//                         backgroundColor: "rgba(9, 77, 136, 0.2)",
//                         borderColor: "#094d88",
//                         borderWidth: 2,
//                         tension: 0.4,
//                         fill: true
//                       }
//                     ]
//                   }}
//                   options={{
//                     elements: {
//                       point: {
//                         radius: 0
//                       }
//                     },
//                     plugins: {
//                       legend: { display: false },
//                       tooltip: { enabled: false }
//                     },
//                     interaction: {
//                       intersect: false
//                     },
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     scales: {
//                       x: { display: false },
//                       y: { display: false, min: 70, max: 80 }
//                     }
//                   }}
//                   height={32}
//                 />
//               </div> */}
//             </div>
//           </div>

//           {/* Tests Completed */}
//           <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
//             <p className="text-sm font-medium text-gray-600">Tests Completed</p>
//             <div className="mt-4 flex items-center justify-between">
//               <div>
//                 <p className="text-3xl font-bold text-gray-900">{Math.floor(examGraphsData?.examSummary?.totalExamsAttempted || 0)}</p>
//                 <div className="mt-1 flex items-center">
//                   <span className={`mr-1 text-xs font-semibold`}>
//                     {/* {examGraphsData?.examSummary?.totalExamsAttempted <= examGraphsData?.examSummary?.last30DaystotalExamsAttempted
//                       ? "▼"
//                       : "▲"} */}
//                     {Math.floor(examGraphsData?.examSummary?.last30DaystotalExamsAttempted || 0)}
//                   </span>
//                   <span className="text-xs text-gray-500">last month</span>
//                 </div>
//               </div>
//               {/* <div className="w-24">
//                 <Bar
//                   data={{
//                     labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
//                     datasets: [
//                       {
//                         label: "Tests",
//                         data: [2, 4, 6, 8, 10, 12],
//                         backgroundColor: "#10ac8b",
//                         borderRadius: 4
//                       }
//                     ]
//                   }}
//                   options={{
//                     plugins: { legend: { display: false }, tooltip: { enabled: false } },
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     scales: {
//                       x: { display: false },
//                       y: { display: false, min: 0, max: 14 }
//                     }
//                   }}
//                   height={32}
//                 />
//               </div> */}
//             </div>
//           </div>

//           {/* Avg. Time/Question */}
//           <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
//             <p className="text-sm font-medium text-gray-600">Avg. Time/Question</p>
//             <div className="mt-4 flex items-center justify-between">
//               <div>
//                 <p className="text-3xl font-bold text-gray-900">{examGraphsData?.examSummary?.timePerQuestion || 0}s</p>
//                 <div className="mt-1 flex items-center">
//                   <span
//                     className={`mr-1 text-xs font-semibold ${examGraphsData?.examSummary?.timePerQuestion <= examGraphsData?.examSummary?.last30DaysAvgTimePerQuestion ? "text-red-500" : "text-green-600"}`}
//                   >
//                     {examGraphsData?.examSummary?.timePerQuestion <= examGraphsData?.examSummary?.last30DaysAvgTimePerQuestion ? "▼" : "▲"}
//                     {Number(examGraphsData?.examSummary?.last30DaysAvgTimePerQuestion || 0).toFixed(1)}s
//                   </span>
//                   <span className="text-xs text-gray-500">vs last month</span>
//                 </div>
//               </div>
//               {/* <div className="w-24">
//                 <Line
//                   data={{
//                     labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
//                     datasets: [
//                       {
//                         label: "Performance",
//                         data: [75, 77, 78, 78.5],
//                         backgroundColor: "rgba(9, 77, 136, 0.2)",
//                         borderColor: "#094d88",
//                         borderWidth: 2,
//                         tension: 0.4,
//                         fill: true
//                       }
//                     ]
//                   }}
//                   options={{
//                     elements: {
//                       point: {
//                         radius: 0
//                       }
//                     },
//                     plugins: {
//                       legend: { display: false },
//                       tooltip: { enabled: false }
//                     },
//                     interaction: {
//                       intersect: false
//                     },
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     scales: {
//                       x: { display: false },
//                       y: { display: false, min: 70, max: 80 }
//                     }
//                   }}
//                   height={32}
//                 />
//               </div> */}
//             </div>
//           </div>

//           {/* Pass Likelihood */}
//           <div className="flex flex-col rounded-xl bg-white p-6 shadow-sm">
//             <p className="text-sm font-medium text-gray-600">Pass Likelihood</p>
//             <div className="mt-4 flex items-center justify-between">
//               <div>
//                 <p className="text-3xl font-bold text-gray-900">
//                   {Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale || 0).toFixed(1)}%
//                 </p>
//                 <div className="mt-1 flex items-center">
//                   <span
//                     className={`mr-1 text-xs font-semibold ${examGraphsData?.passLikelyhoodData?.passLikelyhoodScale > examGraphsData?.passLikelyhoodData?.last30DayPassLikelyhoodScale ? "text-red-500" : "text-green-600"}`}
//                   >
//                     {examGraphsData?.passLikelyhoodData?.passLikelyhoodScale >
//                     examGraphsData?.passLikelyhoodData?.last30DayPassLikelyhoodScale
//                       ? "▼"
//                       : "▲"}
//                     {Number(examGraphsData?.passLikelyhoodData?.last30DayPassLikelyhoodScale || 0).toFixed(1)}%
//                   </span>
//                   <span className="text-xs text-gray-500">vs last month</span>
//                 </div>
//               </div>
//               <div className="w-24">
//                 <Pie
//                   data={{
//                     labels: ["Pass", "Remaining"],
//                     datasets: [
//                       {
//                         data: [
//                           Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale),
//                           100 - Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale)
//                         ],
//                         backgroundColor: ["#10ac8b", "#f3f4f6"],
//                         borderWidth: 0
//                       }
//                     ]
//                   }}
//                   options={{
//                     elements: {
//                       point: {
//                         radius: 0
//                       }
//                     },
//                     plugins: { legend: { display: false }, tooltip: { enabled: false } },
//                     cutout: "70%",
//                     responsive: true,
//                     maintainAspectRatio: false
//                   }}
//                   height={32}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//         {(examGraphsData?.liveExamData?.result || selectedExamId === "all") && (
//           <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Performance Trends */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-6 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Performance Trends</h2>
//                 {isPerformance && (
//                   <div className="flex gap-2">
//                     {filterOptions.map((option) => (
//                       <button
//                         key={option.value}
//                         className={`rounded-lg px-3 py-1 text-xs ${
//                           selectedFilter === option.value ? "bg-[#094d88] text-white" : "bg-gray-100 text-gray-600"
//                         }`}
//                         onClick={() => {
//                           setSelectedFilter(option.value);
//                           examGraphApiData({ examId: userData?.examTarget?.id || "", liveExamId: examId || "" });
//                         }}
//                       >
//                         {option.label}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>
//               <div className="h-80">
//                 <Line
//                   data={{
//                     labels:
//                       liveExamTrends?.length < 3
//                         ? ["Start", ...liveExamTrends?.map((item: any) => item?.liveExam?.name), "End"]
//                         : liveExamTrends?.map((item: any) => item?.liveExam?.name),
//                     datasets: [
//                       {
//                         label: "Score",
//                         data:
//                           liveExamTrends?.length < 3
//                             ? [0, ...liveExamTrends?.map((item: any) => item?.score), 0]
//                             : liveExamTrends?.map((item: any) => item?.score),
//                         backgroundColor: "rgba(9, 77, 136, 0.1)",
//                         borderColor: "#1976d2",
//                         borderWidth: 2,
//                         pointBackgroundColor: "#1976d2",
//                         tension: 0.4,
//                         fill: true
//                       },
//                       {
//                         label: "Target Score (75%)",
//                         data:
//                           liveExamTrends?.length < 3
//                             ? [75, ...liveExamTrends?.map((_: any) => 75), 75]
//                             : liveExamTrends?.map((_: any) => 75),
//                         borderColor: "#ff9800",
//                         borderDash: [8, 4],
//                         pointRadius: 0,
//                         borderWidth: 2,
//                         fill: false
//                       }
//                     ]
//                   }}
//                   options={{
//                     responsive: true,
//                     maintainAspectRatio: false,
//                     plugins: {
//                       legend: { display: false },
//                       tooltip: { enabled: true }
//                     },
//                     scales: {
//                       y: {
//                         min: 1,
//                         max: 100,
//                         grid: { color: "#f3f4f6" },
//                         ticks: { stepSize: 10 }
//                       },
//                       x: {
//                         grid: { color: "#f3f4f6" }
//                       }
//                     }
//                   }}
//                 />
//               </div>
//             </div>

//             {/* Topic Performance */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-6 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Topic Performance</h2>
//                 {isPerformance && (
//                   <button className="flex items-center gap-1 text-xs text-gray-500">
//                     <SortAsc className="h-4 w-4" />
//                     <span>Sort</span>
//                   </button>
//                 )}
//               </div>
//               <div className="flex h-80 items-center justify-center">
//                 {!topicAnalysis || topicAnalysis.length === 0 ? (
//                   <EmptyState type="empty" title="No data available" description="Complete more tests to see your topic performance" />
//                 ) : (
//                   <Bar
//                     data={{
//                       labels: topicAnalysis?.map((item: any) => item?.topicName),
//                       datasets: [
//                         {
//                           label: "Performance",
//                           data: topicAnalysis?.map(
//                             (item: any) => (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 || 0
//                           ),
//                           backgroundColor: ["#1976d2", "#26a69a", "#66bb6a", "#ef5350", "#ffa726", "#ffd600"],
//                           borderRadius: 8,
//                           barPercentage: 0.6,
//                           categoryPercentage: 0.7
//                         }
//                       ]
//                     }}
//                     options={{
//                       indexAxis: "y",
//                       responsive: true,
//                       maintainAspectRatio: false,
//                       plugins: {
//                         legend: { display: false },
//                         tooltip: { enabled: true }
//                       },
//                       scales: {
//                         x: {
//                           min: 0,
//                           max:
//                             topicAnalysis?.reduce(
//                               (max: number, item: any) =>
//                                 Math.max(max, (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100),
//                               0
//                             ) > 10
//                               ? topicAnalysis?.reduce(
//                                   (max: number, item: any) =>
//                                     Math.max(max, (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100),
//                                   0
//                                 )
//                               : 10,
//                           grid: { color: "#f3f4f6" },
//                           ticks: { stepSize: 10 }
//                         },
//                         y: {
//                           grid: { color: "#f3f4f6" }
//                         }
//                       }
//                     }}
//                   />
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//       <div className="mt-6" id="pdf-section-time">
//         {(examGraphsData?.liveExamData?.result || selectedExamId === "all") && (
//           <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Time per Topic */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-4 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Time per Topic</h2>
//                 {isPerformance && (
//                   <select
//                     className="rounded-lg border border-gray-200 px-3 py-1 text-sm"
//                     value={selectedFilter}
//                     onChange={(e) => {
//                       setSelectedFilter(e.target.value);
//                       examGraphApiData({ examId: userData?.examTarget?.id || "", liveExamId: examId || "" });
//                     }}
//                   >
//                     {filterOptions.map((option) => (
//                       <option key={option.value} value={option.value}>
//                         {option.value === "7d"
//                           ? "Last 7 days"
//                           : option.value === "1m"
//                             ? "Last 30 days"
//                             : option.value === "6m"
//                               ? "Last 6 months"
//                               : "All time"}
//                       </option>
//                     ))}
//                   </select>
//                 )}
//               </div>
//               <div className="flex h-64 items-center justify-center">
//                 {!topicAnalysis || topicAnalysis.length === 0 ? (
//                   <EmptyState type="empty" title="No data available" description="Complete more tests to see your time per topic" />
//                 ) : (
//                   <Bar
//                     data={{
//                       labels: topicAnalysis?.map((item: any) => item?.topicName),
//                       datasets: [
//                         {
//                           label: "Time (s)",
//                           data: topicAnalysis?.map((item: any) => item?.duration),
//                           backgroundColor: "#80cbc4",
//                           borderRadius: 8,
//                           barPercentage: 0.6,
//                           categoryPercentage: 0.7
//                         }
//                       ]
//                     }}
//                     options={{
//                       indexAxis: "y",
//                       responsive: true,
//                       maintainAspectRatio: false,
//                       plugins: {
//                         legend: { display: false },
//                         tooltip: {
//                           callbacks: {
//                             label: (ctx) => `${ctx.parsed.x}m`
//                           }
//                         }
//                       },
//                       scales: {
//                         x: {
//                           min: 0,
//                           max: topicAnalysis?.reduce((max: number, item: any) => Math.max(max, item?.duration), 0),
//                           grid: { color: "#f3f4f6" },
//                           ticks: {
//                             callback: (v) => `${v}m`
//                           }
//                         },
//                         y: {
//                           grid: { color: "#f3f4f6" }
//                         }
//                       }
//                     }}
//                   />
//                 )}
//               </div>
//             </div>

//             {/* Time Distribution */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-4 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Time Distribution</h2>
//                 <div className="flex items-center gap-2">
//                   <input type="checkbox" className="accent-[#1976d2]" onChange={(e) => setShowLegend(e.target.checked)} />
//                   <span className="text-sm text-gray-700">Show legend</span>
//                 </div>
//               </div>
//               <div className="flex h-64 items-center justify-center">
//                 {!topicAnalysis || topicAnalysis.length === 0 ? (
//                   <EmptyState type="empty" title="No data available" description="Complete more tests to see your time distribution" />
//                 ) : (
//                   <Pie
//                     data={{
//                       labels: topicAnalysis.map((item: any) => item?.topicName),
//                       datasets: [
//                         {
//                           data: topicAnalysis.map((item: any) => Number((Number(item?.duration) / 60).toFixed(2))),
//                           backgroundColor: ["#42a5f5", "#80cbc4", "#ffb74d", "#ff8a65", "#9575cd", "#f06292"]
//                         }
//                       ]
//                     }}
//                     options={{
//                       responsive: true,
//                       maintainAspectRatio: false,
//                       plugins: {
//                         legend: { display: showLegend, position: "right" }
//                       }
//                     }}
//                   />
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//         {(examGraphsData?.liveExamData?.result || selectedExamId === "all") && (
//           <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Your Strengths */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <h2 className="mb-4 text-lg font-semibold">Your Strengths</h2>
//               <div className="space-y-4">
//                 {topicAnalysis?.filter(
//                   (item: any) => (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 > 75
//                 ).length === 0 ? (
//                   <EmptyState type="empty" title="No topics to show" description="Complete more tests to see your strengths" />
//                 ) : (
//                   topicAnalysis?.map((item: any) => {
//                     if ((item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 > 75) {
//                       return (
//                         <div>
//                           <div className="mb-1 flex items-center justify-between">
//                             <span className="font-medium">{item?.topicName}</span>
//                             <span className="font-semibold text-green-600">
//                               {(
//                                 (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) *
//                                 100
//                               ).toFixed(2) || 0}
//                               %
//                             </span>
//                           </div>
//                           <div className="mb-1 h-2 w-full rounded-full bg-gray-200">
//                             <div
//                               className="h-full rounded-full bg-green-500"
//                               style={{
//                                 width: `${((Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) * 100).toFixed(2) || 0}%`
//                               }}
//                             />
//                           </div>
//                           <p className="text-xs text-gray-600">{item?.topicDescription}</p>
//                         </div>
//                       );
//                     }
//                   })
//                 )}
//               </div>
//               {/* <div className="mt-4 flex justify-end">
//               <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-600">
//                 <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//                 </svg>
//                 <span>Up</span>
//               </span>
//             </div> */}
//             </div>

//             {/* Areas for Improvement */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <h2 className="mb-4 text-lg font-semibold">Areas for Improvement</h2>
//               <div className="space-y-4">
//                 {topicAnalysis?.filter(
//                   (item: any) => (item?.correctAnswers / (item?.attemptedQuestions + item?.unansweredQuestions)) * 100 < 75
//                 ).length === 0 ? (
//                   <EmptyState type="empty" title="No topics to show" description="Complete more tests to see your areas for improvement" />
//                 ) : (
//                   topicAnalysis?.map((item: any) => {
//                     const percentage =
//                       (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) * 100;
//                     let bgColor = "bg-red-50";
//                     let textColor = "text-red-700";
//                     let progressColor = "bg-red-500";
//                     let iconBgColor = "bg-red-100";
//                     let iconColor = "text-red-500";

//                     if (percentage >= 85) {
//                       bgColor = "bg-green-50";
//                       textColor = "text-green-700";
//                       progressColor = "bg-green-500";
//                       iconBgColor = "bg-green-100";
//                       iconColor = "text-green-500";
//                     } else if (percentage >= 75) {
//                       bgColor = "bg-yellow-50";
//                       textColor = "text-yellow-700";
//                       progressColor = "bg-yellow-500";
//                       iconBgColor = "bg-yellow-100";
//                       iconColor = "text-yellow-500";
//                     }

//                     return (
//                       <div key={item?.topicName} className={`flex items-center gap-3 rounded-lg ${bgColor} p-3`}>
//                         <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${iconBgColor} ${iconColor}`}>
//                           <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                             <circle cx="12" cy="12" r="10" />
//                             <path d="M12 8v4" />
//                             <path d="M12 16h.01" />
//                           </svg>
//                         </span>
//                         <div>
//                           <span className={`font-medium ${textColor}`}>{item?.topicName}</span>
//                           <span className={`block text-xs ${textColor}`}>
//                             {percentage.toFixed(2)}% accuracy -{" "}
//                             {percentage >= 85 ? "excellent" : percentage >= 75 ? "good" : "needs improvement"}
//                           </span>
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>
//               {/* <div className="mt-4 flex justify-end">
//               <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-500">
//                 <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" d="M19 13l-4 4-6-6" />
//                 </svg>
//                 <span>Down</span>
//               </span>
//             </div> */}
//             </div>
//           </div>
//         )}
//       </div>
//       <div className="mt-6">
//         {(examGraphsData?.liveExamData?.result || selectedExamId === "all") && (
//           <div id="pdf-section-insights" className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
//             {/* Insights */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-4 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Insights</h2>
//                 <button className="rounded-full bg-blue-50 p-1 text-blue-500">
//                   <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                     <circle cx="12" cy="12" r="10" />
//                     <path d="M12 16v-4" />
//                     <path d="M12 8h.01" />
//                   </svg>
//                 </button>
//               </div>
//               <div className="mb-6 flex flex-col items-center">
//                 {/* Pass Likelihood Gauge (simulated with a partial Pie) */}
//                 <div className="relative flex h-[150px] w-[300px] items-center justify-center">
//                   <svg width="300" height="150" viewBox="0 0 160 80">
//                     <defs>
//                       <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="0">
//                         <stop offset="0%" stopColor="#ff9800" />
//                         <stop offset="50%" stopColor="#ffc107" />
//                         <stop offset="100%" stopColor="#43cea2" />
//                       </linearGradient>
//                     </defs>
//                     {/* Background track */}
//                     <path d="M20,80 A60,60 0 0,1 140,80" fill="none" stroke="#f3f4f6" strokeWidth="16" strokeDasharray="188.5" />
//                     {/* Progress arc */}
//                     <path
//                       d="M20,80 A60,60 0 0,1 140,80"
//                       fill="none"
//                       stroke="url(#gaugeGradient)"
//                       strokeWidth="16"
//                       strokeDasharray="188.5"
//                       strokeDashoffset={`${188.5 - (Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale) * 188.5) / 100}`}
//                     />
//                   </svg>
//                   <div className="absolute inset-0 flex flex-col items-center justify-end pt-8">
//                     <span className="text-3xl font-bold text-gray-900">
//                       {Number(examGraphsData?.passLikelyhoodData?.passLikelyhoodScale || 0).toFixed(1)}%
//                     </span>
//                     <span className="text-sm text-gray-500">Pass Likelihood</span>
//                   </div>
//                 </div>
//               </div>
//               <div>
//                 <h3 className="mb-2 text-base font-semibold">At-Risk Topics</h3>
//                 <div className="space-y-2">
//                   {topicAnalysis?.length === 0 ? (
//                     <EmptyState type="empty" title="No topics to show" description="Complete more tests to see your at-risk topics" />
//                   ) : (
//                     topicAnalysis
//                       ?.filter((item: any) => {
//                         const percentage =
//                           (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) * 100;
//                         return percentage < 75; // Only show topics below 75%
//                       })
//                       .map((item: any) => {
//                         const percentage =
//                           (Number(item?.correctAnswers) / (Number(item?.attemptedQuestions) + Number(item?.unansweredQuestions))) * 100;
//                         let bgColor = "bg-red-50";
//                         let textColor = "text-red-700";
//                         let iconBgColor = "bg-red-100";
//                         let iconColor = "text-red-500";
//                         let statusText = "needs immediate attention";

//                         if (percentage >= 60) {
//                           bgColor = "bg-yellow-50";
//                           textColor = "text-yellow-700";
//                           iconBgColor = "bg-yellow-100";
//                           iconColor = "text-yellow-500";
//                           statusText = "needs improvement";
//                         }

//                         return (
//                           <div key={item?.topicName} className={`flex items-center gap-3 rounded-lg ${bgColor} p-3`}>
//                             <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${iconBgColor} ${iconColor}`}>
//                               <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                                 <circle cx="12" cy="12" r="10" />
//                                 <path d="M12 8v4" />
//                                 <path d="M12 16h.01" />
//                               </svg>
//                             </span>
//                             <div>
//                               <span className={`font-medium ${textColor}`}>{item?.topicName}</span>
//                               <span className={`block text-xs ${textColor}`}>
//                                 {percentage.toFixed(2)}% accuracy - {statusText}
//                               </span>
//                             </div>
//                           </div>
//                         );
//                       })
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* Personalized Recommendations */}
//             <div className="rounded-xl bg-white p-6 shadow-sm">
//               <div className="mb-4 flex items-center justify-between">
//                 <h2 className="text-lg font-semibold">Personalized Recommendations</h2>
//               </div>
//               <div className="space-y-4">
//                 {Object.keys(examGraphsData?.aiRecommendations || {}).length > 0 ? (
//                   <>
//                     {(() => {
//                       const bgColors = ["bg-blue-50", "bg-green-50", "bg-purple-50", "bg-yellow-50", "bg-pink-50"];
//                       const textColors = ["text-blue-900", "text-green-900", "text-purple-900", "text-yellow-900", "text-pink-900"];
//                       const linkColors = ["text-blue-700", "text-green-700", "text-purple-700", "text-yellow-700", "text-pink-700"];
//                       return Object.keys(examGraphsData?.aiRecommendations || {}).map((key: string, index: number) => {
//                         const value = examGraphsData?.aiRecommendations[key];
//                         if (typeof value === "object" && !Array.isArray(value)) {
//                           return (
//                             <div key={key} className={`rounded-lg ${bgColors[index % bgColors.length]} p-4`}>
//                               <h3 className="mb-2 font-semibold capitalize">{key.replace("_", " ")}</h3>
//                               <ul className="space-y-2">
//                                 {Object.entries(value || {}).map(([subKey, subValue]) => (
//                                   <li key={subKey} className={`${textColors[index % textColors.length]} text-xs`}>
//                                     <span className="text-sm font-medium capitalize">{subKey.replace("_", " ")}: </span>
//                                     {String(subValue)}
//                                   </li>
//                                 ))}
//                               </ul>
//                               {/* <a
//                               href="#"
//                               className={`mt-2 inline-block text-sm font-medium ${linkColors[index % linkColors.length]} hover:underline`}
//                             >
//                               View detailed plan
//                             </a> */}
//                             </div>
//                           );
//                         } else if (Array.isArray(value)) {
//                           return (
//                             <div key={key} className={`rounded-lg ${bgColors[index % bgColors.length]} p-4`}>
//                               <h3 className="mb-2 font-semibold capitalize">{key.replace("_", " ")}</h3>
//                               <ul className="list-disc space-y-1 pl-5">
//                                 {value.map((item: string, itemIndex: number) => (
//                                   <li key={itemIndex} className={`${textColors[index % textColors.length]} text-sm`}>
//                                     {item}
//                                   </li>
//                                 ))}
//                               </ul>
//                               {/* <a
//                               href="#"
//                               className={`mt-2 inline-block text-sm font-medium ${linkColors[index % linkColors.length]} hover:underline`}
//                             >
//                               View all items
//                             </a> */}
//                             </div>
//                           );
//                         }
//                         return null;
//                       });
//                     })()}
//                   </>
//                 ) : (
//                   <EmptyState
//                     type="empty"
//                     title="No Recommendations"
//                     description="There are no AI recommendations available for this exam."
//                   />
//                 )}
//               </div>
//             </div>
//           </div>
//         )}
//         {examGraphsData?.liveExamData?.result || selectedExamId === "all" ? (
//           <></>
//         ) : (
//           <EmptyState type="empty" title="No Recommendations" description="There are no AI recommendations available for this exam." />
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }
