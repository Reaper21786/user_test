import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AIChatAssistantPage } from "./pages/aiChatAssistant/AIChatAssistantPage";
import { AILearningPage } from "./pages/AILearningPage";
import { AILearningPlan2Page } from "./pages/AILearningPlan2Page";
import { AITwinPage } from "./pages/AITwinPage";
import { CalendarPage } from "./pages/CalendarPage";
import { ClassesPage } from "./pages/classes/classes";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { DietFitnessPage } from "./pages/DietFitnessPage";
import { ExamAnswerViewPage } from "./pages/ExamAnswerViewPage";
import { ExamCorrectionPage } from "./pages/ExamCorrectionPage";
import { ExamInstructions } from "./pages/ExamInstructions";
import { ExamViewPage } from "./pages/ExamViewPage";
import { GoalSettingPage } from "./pages/GoalSettingPage";
import { LandingPage } from "./pages/LandingPage";
import { LearningStylePage } from "./pages/LearningStylePage";
import { LessonPlanPage } from "./pages/LessonPlanPage";
import { LiveExam } from "./pages/LiveExam";
import { LiveExamNew } from "./pages/LiveExamNew";
import { DayContentPage } from "./pages/lmsDashboard/DayContentPage";
import LMSDashboardPage from "./pages/lmsDashboard/LMSDashboardPage";
import { VideoLessonsPage } from "./pages/lmsDashboard/VideoLessonsPage";
import { LoginPage } from "./pages/LoginPage";
import { MentorPage } from "./pages/MentorPage";
import { ModuleContentPage } from "./pages/ModuleContentPage";
import { NewLiveResult } from "./pages/NewLiveResult";
import { NewLiveTest } from "./pages/NewLiveTest";
import { PerformancePage } from "./pages/PerformancePage";
import { QuestionGenerationPage } from "./pages/QuestionGenerationPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { ResultsPage } from "./pages/result/ResultsPage";
import { Results2Page } from "./pages/Results2Page";
import { SkillExercisePage } from "./pages/SkillExercisePage";
import { SkillsPage } from "./pages/SkillsPage";
import { SmartGadgetsPage } from "./pages/SmartGadgetsPage";
import { SubjectTopics } from "./pages/Syllabus/SubjectTopics";
import { SyllabusPage } from "./pages/Syllabus/SyllabusPage";
import DocumentLearningPage from "./pages/Syllabus/DocumentLearningPage";
import VideoLearningPage from "./pages/Syllabus/VideoLearningPage";
import { TasksPage } from "./pages/TasksPage";
import { Test2Page } from "./pages/Test2Page";
import { TestPage } from "./pages/TestPage";
import { VideoContentPage } from "./pages/VideoContentPage";
import { ROUTES } from "./utils/RoutesPath";

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.base} element={<LandingPage />} />
        <Route path={ROUTES.login} element={<LoginPage />} />
        <Route
          path={ROUTES.goals}
          element={
            <ProtectedRoute>
              <GoalSettingPage />
            </ProtectedRoute>
          }
        />
        {/* Protected Routes */}
        <Route
          path={ROUTES.test}
          element={
            <ProtectedRoute>
              <TestPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.test2}
          element={
            <ProtectedRoute>
              <Test2Page />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.liveExamNewQuestion}
          element={
            <ProtectedRoute>
              <NewLiveTest />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.liveExamResult}
          element={
            <ProtectedRoute>
              <NewLiveResult />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.results}
          element={
            <ProtectedRoute>
              <ResultsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={`${ROUTES.performance}/:examId`}
          element={
            <ProtectedRoute>
              <ResultsPage />
              {/* <PerformancePage /> */}
            </ProtectedRoute>
          }
        />
        <Route
          path={`${ROUTES.results2}/:examId`}
          element={
            <ProtectedRoute>
              <Results2Page />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.performance}
          element={
            <ProtectedRoute>
              {/* <ResultsPage /> */}
              <PerformancePage />
            </ProtectedRoute>
          }
        />

        {/* LMS Dashboard */}
        <Route
          path={ROUTES.lmsDashboard}
          element={
            <ProtectedRoute>
              <LMSDashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course/:courseId/day/:dayNumber"
          element={
            <ProtectedRoute>
              <DayContentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-chat-assistant"
          element={
            <ProtectedRoute>
              <AIChatAssistantPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course/:courseId/day/:dayNumber/video-lessons"
          element={
            <ProtectedRoute>
              <VideoLessonsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.lessonPlan}
          element={
            <ProtectedRoute>
              <LessonPlanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.calendar}
          element={
            <ProtectedRoute>
              <CalendarPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.learningStyle}
          element={
            <ProtectedRoute>
              <LearningStylePage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.dashboard}
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.classes}
          element={
            <ProtectedRoute>
              <ClassesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.liveExam}
          element={
            <ProtectedRoute>
              <LiveExam />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.liveExamNew}
          element={
            <ProtectedRoute>
              <LiveExamNew />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.tasks}
          element={
            <ProtectedRoute>
              <TasksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.resources}
          element={
            <ProtectedRoute>
              <ResourcesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.syllabus}
          element={
            <ProtectedRoute>
              <SyllabusPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.documentLearning}
          element={
            <ProtectedRoute>
              <DocumentLearningPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.videoLearning}
          element={
            <ProtectedRoute>
              <VideoLearningPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.mentor}
          element={
            <ProtectedRoute>
              <MentorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.dietFitness}
          element={
            <ProtectedRoute>
              <DietFitnessPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.smartGadgets}
          element={
            <ProtectedRoute>
              <SmartGadgetsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.aiTwin}
          element={
            <ProtectedRoute>
              <AITwinPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.aiLessonPlan}
          element={
            <ProtectedRoute>
              <AILearningPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.aiLessonPlan2}
          element={
            <ProtectedRoute>
              <AILearningPlan2Page />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.moduleContent}
          element={
            <ProtectedRoute>
              <ModuleContentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.videoContent}
          element={
            <ProtectedRoute>
              <VideoContentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.questionGeneration}
          element={
            <ProtectedRoute>
              <QuestionGenerationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.discriptiveExam}
          element={
            <ProtectedRoute>
              <ExamCorrectionPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.discriptiveExamQuestion}
          element={
            <ProtectedRoute>
              <ExamViewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.mcqExam}
          element={
            <ProtectedRoute>
              <ExamViewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.mcqExamQuestion}
          element={
            <ProtectedRoute>
              <ExamAnswerViewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.discriptiveExamQuestion2}
          element={
            <ProtectedRoute>
              <ExamAnswerViewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.skills}
          element={
            <ProtectedRoute>
              <SkillsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.skillExercise}
          element={
            <ProtectedRoute>
              <SkillExercisePage />
            </ProtectedRoute>
          }
        />
        <Route
          path={ROUTES.examInstructions}
          element={
            <ProtectedRoute>
              <ExamInstructions />
            </ProtectedRoute>
          }
        />

        <Route
          path={ROUTES.topicsBySubjectId}
          element={
            <ProtectedRoute>
              <SubjectTopics />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
