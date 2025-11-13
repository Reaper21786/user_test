import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { ClassAcknowledgment } from "../components/ClassAcknowledgment";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight,
  Video,
  FileText,
  MessageSquare,
  Star,
  Play
} from "lucide-react";

interface Class {
  id: string;
  subject: string;
  topic: string;
  instructor: {
    name: string;
    image: string;
    expertise: string;
  };
  schedule: {
    date: string;
    time: string;
    duration: string;
  };
  attendanceStatus: "pending" | "present" | "absent";
  totalStudents: number;
  presentStudents: number;
  materials: {
    type: "pdf" | "notes" | "video";
    title: string;
  }[];
  description: string;
  preparation: string[];
  day: "yesterday" | "today" | "tomorrow";
  learningPath?: string;
}

export function ClassesPage() {
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);
  const [showAcknowledgmentModal, setShowAcknowledgmentModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);

  const subjects = ["Economics", "Geography", "Indian Polity", "History", "Science"];

  const classes: Class[] = [
    // Yesterday's Classes
    {
      id: "y1",
      subject: "Economics",
      topic: "Fiscal Policy",
      instructor: {
        name: "Dr. Sarah Williams",
        image:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "Economics Professor"
      },
      schedule: {
        date: "2025-02-14",
        time: "10:00 AM",
        duration: "2 hours"
      },
      attendanceStatus: "present",
      totalStudents: 150,
      presentStudents: 145,
      materials: [
        { type: "pdf", title: "Study Notes" },
        { type: "video", title: "Lecture Recording" }
      ],
      description: "Understanding government budgeting and fiscal policies",
      preparation: [
        "Review basic economic concepts",
        "Read previous class notes on monetary policy",
        "Complete assigned pre-reading on fiscal policy",
        "Watch introductory video on government budgeting"
      ],
      day: "yesterday"
    },
    {
      id: "y2",
      subject: "Indian Polity",
      topic: "Constitutional Amendments",
      instructor: {
        name: "Prof. Rajesh Kumar",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "Constitutional Law Expert"
      },
      schedule: {
        date: "2025-02-14",
        time: "2:00 PM",
        duration: "1.5 hours"
      },
      attendanceStatus: "absent",
      totalStudents: 150,
      presentStudents: 132,
      materials: [
        { type: "pdf", title: "Case Studies" },
        { type: "notes", title: "Amendment List" }
      ],
      description: "Study of major constitutional amendments and their impact",
      preparation: [
        "Review basic structure of Constitution",
        "Read about first 10 amendments",
        "Complete the pre-class worksheet",
        "Watch video on amendment procedures"
      ],
      day: "yesterday"
    },

    // Today's Classes
    {
      id: "1",
      subject: "Geography",
      topic: "Indian Climate Systems",
      instructor: {
        name: "Dr. Priya Sharma",
        image:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "Geography Expert"
      },
      schedule: {
        date: "2025-02-15",
        time: "11:30 AM",
        duration: "2 hours"
      },
      attendanceStatus: "pending",
      totalStudents: 150,
      presentStudents: 0,
      materials: [
        { type: "pdf", title: "Maps and Diagrams" },
        { type: "notes", title: "Study Notes" }
      ],
      description: "Comprehensive study of Indian monsoon and climate patterns",
      preparation: [
        "Review basic geography concepts",
        "Study India physical map",
        "Complete weather patterns worksheet",
        "Watch monsoon system video"
      ],
      day: "today",
      learningPath: "geography-climate"
    },
    {
      id: "2",
      subject: "History",
      topic: "Modern India: Freedom Movement",
      instructor: {
        name: "Prof. Arun Kumar",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "Modern History Expert"
      },
      schedule: {
        date: "2025-02-15",
        time: "2:30 PM",
        duration: "2 hours"
      },
      attendanceStatus: "pending",
      totalStudents: 150,
      presentStudents: 0,
      materials: [
        { type: "pdf", title: "Freedom Movement Timeline" },
        { type: "video", title: "Documentary Clips" }
      ],
      description: "Study of Indian independence movement and key figures",
      preparation: [
        "Read about pre-independence events",
        "Review timeline of freedom struggle",
        "Complete biographical notes on key leaders",
        "Watch documentary on independence movement"
      ],
      day: "today",
      learningPath: "history-freedom-movement"
    },

    // Tomorrow's Classes
    {
      id: "t1",
      subject: "Science",
      topic: "Environmental Issues",
      instructor: {
        name: "Dr. Meera Singh",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "Environmental Science Expert"
      },
      schedule: {
        date: "2025-02-16",
        time: "9:30 AM",
        duration: "2 hours"
      },
      attendanceStatus: "pending",
      totalStudents: 150,
      presentStudents: 0,
      materials: [
        { type: "pdf", title: "Case Studies" },
        { type: "video", title: "Documentary" }
      ],
      description: "Analysis of current environmental challenges and solutions",
      preparation: [
        "Review recent environmental reports",
        "Read assigned chapters on climate change",
        "Complete environmental impact assessment exercise",
        "Watch documentary on global warming"
      ],
      day: "tomorrow"
    },
    {
      id: "t2",
      subject: "Economics",
      topic: "International Trade",
      instructor: {
        name: "Prof. David Chen",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        expertise: "International Economics Expert"
      },
      schedule: {
        date: "2025-02-16",
        time: "2:00 PM",
        duration: "2 hours"
      },
      attendanceStatus: "pending",
      totalStudents: 150,
      presentStudents: 0,
      materials: [
        { type: "pdf", title: "Trade Statistics" },
        { type: "notes", title: "Policy Framework" }
      ],
      description: "Understanding global trade patterns and policies",
      preparation: [
        "Review international economics basics",
        "Study current trade statistics",
        "Complete trade analysis worksheet",
        "Read recent trade policy updates"
      ],
      day: "tomorrow"
    }
  ];

  const handleAttendanceClick = (classItem: Class) => {
    setSelectedClass(classItem);
    setShowAttendanceModal(true);
  };

  const markAttendance = (status: "present" | "absent") => {
    if (!selectedClass) return;

    if (status === "present") {
      setShowAttendanceModal(false);
      setShowAcknowledgmentModal(true);
    } else {
      setShowAttendanceModal(false);
      // Update the class status to absent
      const updatedClasses = classes.map((c) =>
        c.id === selectedClass.id
          ? {
              ...c,
              attendanceStatus: status,
              presentStudents: c.presentStudents
            }
          : c
      );
      // In a real app, you would update the backend here
      console.log(`Marking attendance as ${status} for class ${selectedClass.id}`);
    }
  };

  const handleAcknowledgmentConfirm = () => {
    if (!selectedClass) return;

    // Update the class status to present
    const updatedClasses = classes.map((c) =>
      c.id === selectedClass.id
        ? {
            ...c,
            attendanceStatus: "present",
            presentStudents: c.presentStudents + 1
          }
        : c
    );

    setShowAcknowledgmentModal(false);

    // Store the selected class info in localStorage for the AI learning page
    localStorage.setItem(
      "currentLearningTopic",
      JSON.stringify({
        subject: selectedClass.subject,
        topic: selectedClass.topic,
        description: selectedClass.description
      })
    );

    // Navigate to AI Learning Plan 2 page
    navigate("/ai-lesson-plan-2");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "text-[#10ac8b] bg-[#10ac8b]/10";
      case "absent":
        return "text-[#094d88] bg-[#094d88]/10";
      default:
        return "text-[#10ac8b] bg-[#10ac8b]/10";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="h-4 w-4" />;
      case "absent":
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const renderAttendanceButton = (classItem: Class) => {
    switch (classItem.attendanceStatus) {
      case "present":
        return (
          <button className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#10ac8b] px-3 py-1.5 text-sm text-white">
            <CheckCircle className="h-4 w-4" />
            Marked Present
          </button>
        );
      case "absent":
        return (
          <button className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#094d88] px-3 py-1.5 text-sm text-white">
            <XCircle className="h-4 w-4" />
            Marked Absent
          </button>
        );
      case "pending":
        return (
          <button
            onClick={() => handleAttendanceClick(classItem)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#094d88] px-3 py-1.5 text-sm text-white transition-colors hover:bg-[#10ac8b]"
          >
            <CheckCircle className="h-4 w-4" />
            Mark Attendance
          </button>
        );
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Classes</h1>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Attendance Rate:</span>
            <span className="text-lg font-semibold text-indigo-600">92%</span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="min-w-[300px] flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search classes..."
                className="w-full rounded-lg border-2 border-gray-200 py-2 pl-10 pr-4 focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-lg border-2 border-gray-200 px-4 py-2 focus:border-indigo-600 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            >
              <option value="all">All Subjects</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            <button className="flex items-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]">
              <Filter className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Today's Classes */}
        <div>
          <h2 className="mb-4 text-lg font-semibold">Today's Classes</h2>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {classes.map((classItem) => (
              <div key={classItem.id} className="overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md">
                <div
                  className={`h-1 ${
                    classItem.attendanceStatus === "present"
                      ? "bg-[#10ac8b]"
                      : classItem.attendanceStatus === "absent"
                        ? "bg-[#094d88]"
                        : "bg-[#10ac8b]"
                  }`}
                />

                <div className="p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
                      {classItem.subject}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getStatusColor(classItem.attendanceStatus)}`}
                    >
                      {getStatusIcon(classItem.attendanceStatus)}
                      {classItem.attendanceStatus.charAt(0).toUpperCase() + classItem.attendanceStatus.slice(1)}
                    </span>
                  </div>

                  <h3 className="mb-2 text-sm font-medium">{classItem.topic}</h3>
                  <p className="mb-3 line-clamp-2 text-xs text-gray-600">{classItem.description}</p>

                  <div className="mb-3 flex items-center gap-3">
                    <img src={classItem.instructor.image} alt={classItem.instructor.name} className="h-8 w-8 rounded-full object-cover" />
                    <div>
                      <div className="text-sm font-medium">{classItem.instructor.name}</div>
                      <div className="text-xs text-gray-600">{classItem.instructor.expertise}</div>
                    </div>
                  </div>

                  <div className="mb-3 grid grid-cols-3 gap-2">
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="text-xs">{new Date(classItem.schedule.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Clock className="h-3.5 w-3.5" />
                      <span className="text-xs">{classItem.schedule.time}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                      <Users className="h-3.5 w-3.5" />
                      <span className="text-xs">
                        {classItem.presentStudents}/{classItem.totalStudents}
                      </span>
                    </div>
                  </div>

                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {classItem.materials.map((material, index) => (
                      <button
                        key={index}
                        className="flex items-center gap-1.5 rounded bg-gray-50 px-2 py-1 text-xs transition-colors hover:bg-gray-100"
                      >
                        {material.type === "pdf" && <FileText className="h-3.5 w-3.5" />}
                        {material.type === "video" && <Video className="h-3.5 w-3.5" />}
                        {material.type === "notes" && <BookOpen className="h-3.5 w-3.5" />}
                        {material.title}
                      </button>
                    ))}
                  </div>

                  {/* Preparation Requirements */}
                  <div className="mt-4 rounded-lg bg-indigo-50 p-4">
                    <h4 className="mb-2 text-sm font-medium text-indigo-900">Preparation Required:</h4>
                    <ul className="space-y-2">
                      {classItem.preparation.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-indigo-800">
                          <div className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex gap-2">
                    {renderAttendanceButton(classItem)}
                    {classItem.attendanceStatus === "present" && (
                      <button className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#094d88] px-3 py-1.5 text-sm text-white transition-colors hover:bg-[#10ac8b]">
                        <Play className="h-4 w-4" />
                        Join Class
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance Modal */}
      {showAttendanceModal && selectedClass && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6">
            <h3 className="mb-4 text-xl font-semibold">Mark Attendance</h3>
            <div className="mb-6">
              <div className="mb-1 font-medium">{selectedClass.subject}</div>
              <div className="text-gray-600">{selectedClass.topic}</div>
              <div className="mt-2 text-sm text-gray-600">
                {selectedClass.schedule.time} • {selectedClass.schedule.duration}
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => markAttendance("present")}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#10ac8b] px-4 py-2 text-white transition-colors hover:bg-[#094d88]"
              >
                <CheckCircle className="h-4 w-4" />
                Present
              </button>
              <button
                onClick={() => markAttendance("absent")}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]"
              >
                <XCircle className="h-4 w-4" />
                Absent
              </button>
            </div>
            <button
              onClick={() => setShowAttendanceModal(false)}
              className="mt-4 w-full rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-[#094d88]/10"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Acknowledgment Modal */}
      {showAcknowledgmentModal && selectedClass && (
        <ClassAcknowledgment
          onConfirm={handleAcknowledgmentConfirm}
          onCancel={() => setShowAcknowledgmentModal(false)}
          classDetails={{
            subject: selectedClass.subject,
            topic: selectedClass.topic
          }}
        />
      )}
    </DashboardLayout>
  );
}
