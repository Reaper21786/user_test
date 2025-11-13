import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import {
  Brain,
  Target,
  Clock,
  Calendar,
  Activity,
  Users,
  Lightbulb,
  CheckCircle,
  BarChart2,
  FileText,
  Video,
  Headphones,
  PenTool,
  Map
} from "lucide-react";
import { useAppSelector } from "../redux/hooks";
import { useProfileGetQuery } from "@/redux/apiService/userProfileApisService";

interface StudentProfile {
  name: string;
  learningStyle: {
    primary: "visual" | "auditory" | "reading" | "kinesthetic";
    secondary: "visual" | "auditory" | "reading" | "kinesthetic";
  };
  targetExam: string;
  targetYear: string;
  focusAreas: string[];
  studyHours: number;
}

interface DailySchedule {
  day: string;
  sessions: {
    time: string;
    duration: string;
    subject: string;
    topic: string;
    activities: {
      type: string;
      description: string;
    }[];
  }[];
}

interface LearningResource {
  title: string;
  type: "video" | "document" | "audio" | "interactive";
  style: "visual" | "auditory" | "reading" | "kinesthetic";
  url: string;
  duration?: string;
  description: string;
}

export function AILearningPage() {
  const navigate = useNavigate();
  const { data: userData } = useProfileGetQuery({});
  // const testData = useAppSelector((state) => state.userData.userExamResult.testData);
  console.log({ userData });
  const staticTestData = {
    answers: [2, 0, 2],
    confidenceLevels: [50, 75, 75],
    timeUsed: 18,
    submitTime: "2025-06-12T15:09:50.575Z",
    startTime: "2025-06-12T15:09:31.759Z",
    endTime: "2025-06-12T15:09:50.575Z",
    paper: "80e40720-ce19-4119-8ac5-55b7ddc8ad67",
    questions: [
      {
        question: "Which of the following is the most accurate and broad definition of cognition?",
        options: [
          "The process of memorizing facts and figures.",
          "The mental action or process of acquiring knowledge and understanding through thought, experience, and the senses.",
          "The ability to solve complex mathematical problems.",
          "The physical act of perceiving the world around us."
        ],
        correct_answer: 1,
        explanation:
          "Cognition encompasses all mental processes involved in acquiring knowledge and understanding. This includes perception, attention, memory, language, learning, reasoning, and problem-solving. Option 1 is the best fit.",
        subject_id: "94039986-0b2f-11f0-a196-f4a4757db248",
        subject_name: "PASCO Assessment",
        topic_id: "a6f7a8b9-c0d1-e2f3-a4b5-c6d7e8f9a0b1",
        topic_name: "Introduction to Cognition",
        difficulty_level: "EASY",
        text: "Which of the following is the most accurate and broad definition of cognition?",
        sectionId: "6ff033f7-0b1f-11f0-a8a3-7efae5683948",
        section: "PASCO Assessment"
      },
      {
        question: "When trying to understand a complex process, which of these visual aids would you find MOST helpful?",
        options: [
          "A written description with detailed paragraphs.",
          "A flowchart showing the steps in sequence.",
          "A lecture where someone explains the process verbally.",
          "A hands-on demonstration of the process."
        ],
        correct_answer: 1,
        explanation:
          "A flowchart is a diagram that visually represents a process, making it easier to understand the sequence of steps and their relationships. Visual learners often benefit from this type of representation.",
        subject_id: "4ec0fec8-0b4d-11f0-b0fe-f4a4757db248",
        subject_name: "VARK Assessment",
        topic_id: "e2b3c4d5-e6f7-a8b9-c0d1-e2f3a4b5c6d7",
        topic_name: "Using Diagrams",
        difficulty_level: "EASY",
        text: "When trying to understand a complex process, which of these visual aids would you find MOST helpful?",
        sectionId: "4f0e5b3c-0b1a-11f0-a8a3-7efae5683948",
        section: "VARK Assessment"
      },
      {
        question:
          "Which of the following Schedules of the Indian Constitution deals with the allocation of seats in the Council of States (Rajya Sabha)?",
        options: ["Fourth Schedule", "Fifth Schedule", "Sixth Schedule", "Third Schedule"],
        correct_answer: 0,
        explanation:
          "The Fourth Schedule of the Indian Constitution deals with the allocation of seats for each State and Union Territory in the Council of States (Rajya Sabha). The Fifth Schedule deals with provisions relating to the administration and control of Scheduled Areas and Scheduled Tribes. The Sixth Schedule deals with the administration of tribal areas in the states of Assam, Meghalaya, Tripura, and Mizoram. The Third Schedule contains the forms of oaths or affirmations to be made by various constitutional functionaries.",
        subject_id: "327c9be6-0b4c-11f0-b0fe-f4a4757db248",
        subject_name: "Indian Policy",
        topic_id: "a1b2c3d4-e5f6-7890-abcd-1234567890ef",
        topic_name: "Indian Constitution",
        difficulty_level: "MEDIUM",
        text: "Which of the following Schedules of the Indian Constitution deals with the allocation of seats in the Council of States (Rajya Sabha)?",
        sectionId: "8e6e9efb-0b1f-11f0-a8a3-7efae5683948",
        section: "Subject Knowledge"
      }
    ]
  };
  const [activeTab, setActiveTab] = useState<"overview" | "schedule" | "resources" | "progress">("overview");
  const [selectedDay, setSelectedDay] = useState<string>("monday");
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserProfile = () => {
      try {
        // Get user data from localStorage
        const userData = JSON.parse(localStorage.getItem("userData") || "{}");
        // const goalData = JSON.parse(localStorage.getItem("goalData") || "{}");

        // Calculate VARK profile from test answers
        const varkAnswers = staticTestData.answers.slice(0, 4);
        const varkScores = {
          visual: 0,
          auditory: 0,
          reading: 0,
          kinesthetic: 0
        };

        varkAnswers.forEach((answer: number, index: number) => {
          if (answer === null) return;
          if (answer === 0) varkScores.visual += 25;
          else if (answer === 1) varkScores.auditory += 25;
          else if (answer === 2) varkScores.reading += 25;
          else if (answer === 3) varkScores.kinesthetic += 25;
        });

        // Determine primary and secondary learning styles
        const styles = Object.entries(varkScores)
          .sort(([, a], [, b]) => b - a)
          .map(([style]) => style as "visual" | "auditory" | "reading" | "kinesthetic");

        const profile: StudentProfile = {
          name: userData?.name || "Student",
          learningStyle: {
            primary: styles[0],
            secondary: styles[1]
          },
          targetExam: userData?.examTarget?.name || "UPSC CSE",
          targetYear: userData?.examYear || "2025",
          focusAreas: userData?.examTarget?.subjects || ["Indian Polity", "Geography", "Economics"],
          studyHours: parseInt(userData?.studyHours) || 7
        };

        setStudentProfile(profile);
        setLoading(false);
      } catch (error) {
        console.error("Error loading user profile:", error);
        // navigate("/login");
      }
    };

    loadUserProfile();
  }, [navigate]);

  if (loading || !studentProfile) {
    return (
      <DashboardLayout>
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-indigo-600" />
        </div>
      </DashboardLayout>
    );
  }

  // Sample weekly schedule
  const weeklySchedule: Record<string, DailySchedule> = {
    monday: {
      day: "Monday",
      sessions: [
        {
          time: "Morning",
          duration: "3 hours",
          subject: "Modern History",
          topic: "Indian National Movement (1857-1900)",
          activities: [
            { type: "Visual Learning", description: "Study timeline infographics" },
            { type: "Reading", description: "NCERT Chapter 3" },
            { type: "Practice", description: "Create mind maps" },
            { type: "Assessment", description: "10 practice questions" }
          ]
        },
        {
          time: "Afternoon",
          duration: "2 hours",
          subject: "Geography",
          topic: "Climate",
          activities: [
            { type: "Video", description: "Watch lecture on monsoon patterns" },
            { type: "Interactive", description: "Map exercises" },
            { type: "Notes", description: "Color-coded note making" }
          ]
        },
        {
          time: "Evening",
          duration: "2 hours",
          subject: "Current Affairs",
          topic: "Daily Analysis",
          activities: [
            { type: "Audio", description: "News summary" },
            { type: "Reading", description: "Magazine analysis" },
            { type: "Writing", description: "Opinion piece" }
          ]
        }
      ]
    }
    // Add other days similarly
  };

  // Sample learning resources
  const learningResources: LearningResource[] = [
    {
      title: "Introduction to Preamble",
      type: "video",
      style: "visual",
      url: "https://www.youtube.com/watch?v=F3Nfz0--5TQ",
      duration: "1 hour 15 minutes",
      description: "Comprehensive overview of the Indian Constitution's Preamble and its key elements"
    },
    {
      title: "Geography Concept Maps",
      type: "document",
      style: "visual",
      url: "https://example.com/doc1",
      description: "Visual representation of geographical concepts"
    },
    {
      title: "Economics Audio Lectures",
      type: "audio",
      style: "auditory",
      url: "https://example.com/audio1",
      duration: "2 hours",
      description: "Detailed audio explanations of economic concepts"
    }
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 text-white">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <Brain className="h-8 w-8" />
            </div>
            <div>
              <h1 className="mb-1 text-2xl font-bold">Personalized UPSC Preparation Plan</h1>
              <p className="opacity-90">AI-powered learning path tailored to your style and goals</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                <span>Learning Style</span>
              </div>
              <div className="text-2xl font-bold">{studentProfile.learningStyle.primary}</div>
              <div className="text-sm opacity-80">Primary preference</div>
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5" />
                <span>Target Exam</span>
              </div>
              <div className="text-2xl font-bold">{studentProfile.targetExam}</div>
              <div className="text-sm opacity-80">{studentProfile.targetYear}</div>
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>Study Hours</span>
              </div>
              <div className="text-2xl font-bold">{studentProfile.studyHours}</div>
              <div className="text-sm opacity-80">hours per day</div>
            </div>

            <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
              <div className="mb-2 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                <span>Focus Areas</span>
              </div>
              <div className="text-2xl font-bold">{studentProfile.focusAreas.length}</div>
              <div className="text-sm opacity-80">core subjects</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "overview" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("schedule")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "schedule" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Daily Schedule
          </button>
          <button
            onClick={() => setActiveTab("resources")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "resources" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Learning Resources
          </button>
          <button
            onClick={() => setActiveTab("progress")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "progress" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Progress Tracking
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Student Profile */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">Student Profile</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-medium">{studentProfile.name}</div>
                    <div className="text-sm text-gray-600">{studentProfile.targetExam} Aspirant</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-1 text-sm text-gray-600">Primary Style</div>
                    <div className="font-medium capitalize">{studentProfile.learningStyle.primary}</div>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-1 text-sm text-gray-600">Secondary Style</div>
                    <div className="font-medium capitalize">{studentProfile.learningStyle.secondary}</div>
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm font-medium text-gray-700">Focus Areas</div>
                  <div className="flex flex-wrap gap-2">
                    {studentProfile.focusAreas.map((area, index) => (
                      <span key={index} className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-600">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold">Weekly Overview</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-medium">Current Week</div>
                    <div className="text-sm text-gray-600">February 12 - February 18</div>
                  </div>
                </div>
                <div>
                  <div className="mb-2 text-sm font-medium text-gray-700">Weekly Goals</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Complete Constitutional Framework fundamentals</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Practice 5 Geography mock tests</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-gray-50 p-3">
                      <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
                      <span>Revise Economic Reforms chapter</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "schedule" && (
          <div className="rounded-xl bg-white shadow-sm">
            <div className="border-b border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Daily Schedule</h2>
                <div className="flex gap-2">
                  {["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"].map((day) => (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`rounded-lg px-3 py-1 text-sm font-medium transition-colors ${
                        selectedDay === day ? "bg-indigo-600 text-white" : "hover:bg-gray-100"
                      }`}
                    >
                      {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6">
              {weeklySchedule[selectedDay]?.sessions.map((session, index) => (
                <div key={index} className="mb-6 last:mb-0">
                  <div className="mb-4 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-medium">{session.time} Session</div>
                      <div className="text-sm text-gray-600">{session.duration}</div>
                    </div>
                  </div>
                  <div className="ml-16">
                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="mb-4 flex items-start justify-between">
                        <div>
                          <h3 className="font-medium">{session.subject}</h3>
                          <p className="text-sm text-gray-600">{session.topic}</p>
                        </div>
                        <span className="text-sm text-gray-600">{session.duration}</span>
                      </div>
                      <div className="space-y-2">
                        {session.activities.map((activity, actIndex) => (
                          <div key={actIndex} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                            <span className="font-medium">{activity.type}:</span>
                            <span className="text-gray-600">{activity.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "resources" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {learningResources.map((resource, index) => (
              <div key={index} className="overflow-hidden rounded-xl bg-white shadow-sm">
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                        resource.type === "video"
                          ? "bg-blue-50 text-blue-600"
                          : resource.type === "document"
                            ? "bg-green-50 text-green-600"
                            : resource.type === "audio"
                              ? "bg-yellow-50 text-yellow-600"
                              : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      {resource.type === "video" && <Video className="h-6 w-6" />}
                      {resource.type === "document" && <FileText className="h-6 w-6" />}
                      {resource.type === "audio" && <Headphones className="h-6 w-6" />}
                      {resource.type === "interactive" && <PenTool className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className="font-medium">{resource.title}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            resource.style === "visual"
                              ? "bg-blue-50 text-blue-600"
                              : resource.style === "auditory"
                                ? "bg-green-50 text-green-600"
                                : resource.style === "reading"
                                  ? "bg-yellow-50 text-yellow-600"
                                  : "bg-purple-50 text-purple-600"
                          }`}
                        >
                          {resource.style} learners
                        </span>
                        {resource.duration && <span className="text-sm text-gray-600">{resource.duration}</span>}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </div>
                <div className="border-t border-gray-100 bg-gray-50 px-6 py-4">
                  <a
                    href={resource.url}
                    target="_blank"
                    onClick={(e) => {
                      e.preventDefault();
                      if (resource.type === "video") {
                        navigate(`/module/indian-polity/topic/constitution/content/content-1`);
                      } else {
                        window.open(resource.url, "_blank");
                      }
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700"
                  >
                    Access Resource
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "progress" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Progress Overview */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold">Progress Overview</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <BarChart2 className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Overall Progress</div>
                    <div className="text-2xl font-bold">75%</div>
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium">Subject Progress</span>
                    <span className="text-gray-600">Last Updated: Today</span>
                  </div>
                  <div className="space-y-4">
                    {studentProfile.focusAreas.map((subject, index) => (
                      <div key={index}>
                        <div className="mb-1 flex justify-between text-sm">
                          <span>{subject}</span>
                          <span className="font-medium">{Math.floor(Math.random() * 30) + 70}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                          <div className="h-full rounded-full bg-indigo-600" style={{ width: `${Math.floor(Math.random() * 30) + 70}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Performance */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold">Weekly Performance</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-1 text-sm text-gray-600">Study Hours</div>
                    <div className="text-2xl font-bold">28.5</div>
                    <div className="text-sm text-green-600">+2.5 hrs vs last week</div>
                  </div>
                  <div className="rounded-lg bg-gray-50 p-4">
                    <div className="mb-1 text-sm text-gray-600">Tests Taken</div>
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-sm text-green-600">85% average score</div>
                  </div>
                </div>
                <div className="rounded-lg bg-gray-50 p-4">
                  <div className="mb-4 text-sm font-medium">Daily Study Hours</div>
                  <div className="flex h-40 items-end justify-between">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                      <div key={day} className="flex flex-col items-center gap-2">
                        <div className="w-8 rounded-t bg-indigo-600" style={{ height: `${Math.random() * 100}px` }} />
                        <span className="text-xs text-gray-600">{day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
