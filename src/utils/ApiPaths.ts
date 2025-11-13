const basePath = "/api/v1/auth";
const userPath = "/api/v1/users";
const ExamPath = "/api/v1/exams";
const syllabusPath = "/api/v1/syllabus";
const syllabusNewPath = "/api/v1/syllabus-new";
const questionPath = "/api/v1/questions";
const answerSheetPath = "/api/v1/answersheet";
const liveExamPath = "/api/v1/live-exam";
const examAnalyticsPath = "/api/v1/analytics";
const classesPath = "/api/v1/classes";

const APIURLS = {
  LOGIN: `${basePath}/login`,
  LOGOUT: `${basePath}/logout`,
  SIGNUP: `${basePath}/signup`,
  OTPVERIFY: `${basePath}/verify_otp`,
  OTPRESEND: `${basePath}/resend_otp`,
  FORGOTPASSWORD: `${basePath}/forgot_password`,
  SET_PASSWORD: `${basePath}/set_password`,

  // Exam
  TARGETEXAM: `${ExamPath}/target-exams`,
  STATE_EXAM: `${ExamPath}/states`,
  EXAM_QUESTION_GET: `${questionPath}/onboarding-assessment`,
  EXAM_SUBMIT: `${ExamPath}/onboarding-assessment/submit`,
  EXAM_RESULTS: `${ExamPath}/results`,
  EXAM_SUBJECT_API: `${ExamPath}/subjects`,
  EXAM_TOPIC_API: `${ExamPath}/topics`,
  EXAM_QUESTION_GENERATION_API: `${questionPath}/mock-assessment`,
  LIVE_EXAM_GET: `${answerSheetPath}/upcoming-exams`,
  TESTPRESS_EXAM_URL: `${answerSheetPath}/attempt-exam`,
  LIVE_EXAM_APPLY: `${ExamPath}/live/apply`,

  // live exam
  LIVE_EXAM_GET_QUESTIONS: `${liveExamPath}/questions`,
  LIVE_EXAM_SUBMIT: `${liveExamPath}/attempt`,

  // Profile
  PROFILE: `${userPath}/add_profile`,
  PROFILE_GET: `${userPath}/get_profile`,
  USER_BATCHES: `${answerSheetPath}/user-batches`,

  // Ocr apis
  OCR_EXAM_PAPER: `${answerSheetPath}/exam-list`,
  OCR_EXAM_PAPER_UPLOAD: `${answerSheetPath}/upload-answersheet`,
  EXAM_ANALYSIS: `${answerSheetPath}/exam-analysis`,
  EXAM_GRAPHS: `${examAnalyticsPath}/exam-graphs`,

  // Analytics
  STUDENT_ANALYTICS: `${examAnalyticsPath}/students`,
  STUDENT_PERFORMANCE: `${examAnalyticsPath}/students/performance`,
  STUDENT_PERFORMANCE_LINE_CHART: `${examAnalyticsPath}/students/performance-line-chart`,
  STUDENT_SUBJECT_PERFORMANCE: `${examAnalyticsPath}/students/subject-performance`,
  STUDENT_TEST_DURATION_VS_MARKS: `${examAnalyticsPath}/students/test-duration-vs-marks-performance`,
  STUDENT_TOPIC_DETAILS: `${examAnalyticsPath}/students/topic-details-performance`,
  STUDENT_STRONG_WEAK_TOPICS: `${examAnalyticsPath}/students/strong-weak-topics-performance`,
  STUDENT_ACCURACY_HEATMAP: `${examAnalyticsPath}/students/accuracy-heatmap-data-performance`,
  STUDENT_LIVE_EXAM_PERFORMANCE: `${examAnalyticsPath}/students/live-exam-performance`,

  // Syllabus
  SUBJECTS: `${syllabusPath}/subjects`,
  SYLLABUS_NEW: `${syllabusNewPath}/syllabus`,
  SYLLABUS_NEW_SAVE_READING_CONTENT: `${syllabusNewPath}/save-reading-content`,

  TOPICS_BY_SUBJECT: `${syllabusPath}/topics/:subjectId`,
  SUBTOPICS_BY_TOPIC: `${syllabusPath}/sub-topics/:topicId`,
  SUBTOPIC_CONTENT: `${syllabusNewPath}/content-material`,
  TOPIC_WISE_SUB_TOPICS: `${syllabusNewPath}/topic-wise-sub-topics`,
  SYLLABUS_BY_CHAPTER: `${syllabusNewPath}/syllabus-chapters`,

  // Classes
  CLASSES: `${classesPath}/:page/:limit`,
  MARK_ATTENDANCE: `${classesPath}/mark-attendance`
} as const;
export default APIURLS;
