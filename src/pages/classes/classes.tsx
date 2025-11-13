import {
  Activity,
  AlertCircle,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  Clock,
  CloudCog,
  Download,
  FileText,
  Filter,
  Info,
  Play,
  Search,
  Share2,
  Sparkles,
  Star,
  Trophy,
  Users,
  Video,
  Wifi,
  WifiOff,
  XCircle,
  MapPin
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { useGetClassesQuery, useMarkAttendanceMutation, ScheduleType, ClassApiResponse } from "../../redux/apiService/classesApiService";
import { useProfileGetQuery } from "@/redux/apiService/userProfileApisService";
import { useGetSubjectsQuery } from "../../redux/apiService/syllabusService";
import { useDebounce } from "../../hooks/useDebounce";

export function ClassesPage() {
  const navigate = useNavigate();

  const { data: userData } = useProfileGetQuery({});
  const user = "";
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("");

  // Fetch subjects for the dropdown
  const { data: subjectsData, isLoading: isSubjectsLoading } = useGetSubjectsQuery({
    page: 1,
    limit: 100 // Get all subjects
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<"yesterday" | "today" | "tomorrow">("today");
  // Helper function to check if attendance is marked for a class
  const isAttendanceMarked = (classItem: ClassApiResponse): boolean => {
    return classItem.userAttendance && classItem.userAttendance.length > 0;
  };

  // Helper function to get attendance status
  const getAttendanceStatus = (classItem: ClassApiResponse): "PRESENT" | "ABSENT" | "LATE" | null => {
    if (!classItem.userAttendance || classItem.userAttendance.length === 0) {
      return null;
    }
    return classItem.userAttendance[0].attendanceStatus;
  };

  // Helper function to get attendance time
  const getAttendanceTime = (classItem: ClassApiResponse): string | null => {
    if (!classItem.userAttendance || classItem.userAttendance.length === 0) {
      return null;
    }
    const markedAt = new Date(classItem.userAttendance[0].markedAt);
    return markedAt.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  };
  const [showAttendanceConfirmation, setShowAttendanceConfirmation] = useState(false);
  const [pendingAttendanceClass, setPendingAttendanceClass] = useState<ClassApiResponse | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit] = useState(10);

  // Debounce search query to avoid excessive API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  console.log(userData);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, []);

  // Get subjects from API or fallback to static list
  const subjects = subjectsData?.data?.rows?.map((subject) => subject.name) || [
    "Economics",
    "Geography",
    "Indian Polity",
    "History",
    "Science",
    "Current Affairs"
  ];

  // Get total subjects count for display
  const totalSubjects = subjectsData?.data?.count ?? subjects.length;

  // Generate dates
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatDate = (date: Date) => {
    return date.toISOString().split("T")[0];
  };

  // Convert selectedDay to ScheduleType
  const getScheduleType = (day: "yesterday" | "today" | "tomorrow"): ScheduleType => {
    switch (day) {
      case "yesterday":
        return ScheduleType.YESTERDAY;
      case "today":
        return ScheduleType.TODAY;
      case "tomorrow":
        return ScheduleType.TOMORROW;
      default:
        return ScheduleType.TODAY;
    }
  };

  // API Query parameters
  const apiParams = {
    page: currentPage,
    limit: currentLimit,
    // userId: (user as any)?.id,
    subjectId: selectedSubjectId || undefined,
    schedule: getScheduleType(selectedDay),
    search: debouncedSearchQuery || undefined // Use debounced search query
  };

  // API Query
  const {
    data: classesData,
    isLoading,
    error,
    refetch
  } = useGetClassesQuery(apiParams, {
    // skip: !(user as any)?.id,
    refetchOnMountOrArgChange: true
  });

  // Debug API params
  console.log("API Params:", apiParams);

  // Mark Attendance Mutation
  const [markAttendance, { isLoading: isMarkingAttendance }] = useMarkAttendanceMutation();

  const classes = classesData?.data?.rows || [];

  console.log({
    selectedDay,
    scheduleType: getScheduleType(selectedDay),
    classes,
    classesData: classesData?.data
  });

  // Helper function to get day status
  const getDayStatus = (date: string | null | undefined): "yesterday" | "today" | "tomorrow" => {
    if (!date) return "today"; // fallback for null/undefined dates

    // Create dates in local timezone for comparison
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of day

    const classDate = new Date(date);
    classDate.setHours(0, 0, 0, 0); // Set to start of day

    const diffTime = classDate.getTime() - today.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "today";
    else if (diffDays === 1) return "tomorrow";
    else if (diffDays === -1) return "yesterday";
    else return "today"; // fallback
  };

  // Helper function to get live status
  const getLiveStatus = (
    date: string | null | undefined,
    startTime: string | null | undefined,
    endTime: string | null | undefined
  ): "upcoming" | "live" | "ended" => {
    if (!date || !startTime || !endTime) return "upcoming"; // fallback for missing data

    const now = new Date();
    const classStartTime = new Date(`${date}T${startTime}`);
    const classEndTime = new Date(`${date}T${endTime}`);

    if (now < classStartTime) return "upcoming";
    else if (now >= classStartTime && now <= classEndTime) return "live";
    else return "ended";
  };

  // Helper function to get the appropriate faculty (main or backup)
  const getClassFaculty = (classItem: ClassApiResponse) => {
    if (!classItem.classBatch?.batchSubjects || classItem.classBatch.batchSubjects.length === 0) {
      return null;
    }

    if (classItem.isBackupFacultyEnabled) {
      // Find backup faculty
      const backupFaculty = classItem.classBatch.batchSubjects.find((subject) => subject.facultyType === "BACKUP");
      return backupFaculty?.faculty || null;
    } else {
      // Find main faculty
      const mainFaculty = classItem.classBatch.batchSubjects.find((subject) => subject.facultyType === "MAIN");
      return mainFaculty?.faculty || null;
    }
  };

  // Helper function to get the subject from batch subjects
  const getClassSubject = (classItem: ClassApiResponse) => {
    if (!classItem.classBatch?.batchSubjects || classItem.classBatch.batchSubjects.length === 0) {
      return null;
    }

    // Get subject from the first batch subject (they should all have the same subject)
    return classItem.classBatch.batchSubjects[0]?.subject || null;
  };

  const joinClass = (classItem: ClassApiResponse) => {
    const topicData = {
      subject: getClassSubject(classItem)?.name ?? "Unknown Subject",
      topic: classItem.classTopics?.[0]?.topic?.name ?? "General Topic",
      description: classItem.classTopics?.[0]?.topic?.description ?? "Class description",
      instructor: {
        name: getClassFaculty(classItem)?.name ?? "Instructor Not Assigned",
        email: getClassFaculty(classItem)?.email ?? ""
      },
      schedule: {
        date: classItem.date ?? "",
        time: classItem.startTime ?? "Time TBD",
        duration: `${classItem.durationMinutes ?? 0} minutes`
      },
      difficulty: "intermediate"
    };

    localStorage.setItem("currentLearningTopic", JSON.stringify(topicData));

    navigate("/ai-chat-assistant", { state: { topic: topicData } });
  };

  const getBookingStatusColor = (status: string) => {
    switch (status) {
      case "booked":
        return "text-[#10ac8b] bg-[#10ac8b]/10";
      case "waitlisted":
        return "text-amber-600 bg-amber-50";
      case "attended":
        return "text-[#094d88] bg-[#094d88]/10";
      case "missed":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getBookingStatusIcon = (status: string) => {
    switch (status) {
      case "booked":
        return <CheckCircle className="h-4 w-4" />;
      case "waitlisted":
        return <Clock className="h-4 w-4" />;
      case "attended":
        return <Award className="h-4 w-4" />;
      case "missed":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getBookingStatusText = (status: string) => {
    switch (status) {
      case "booked":
        return "Seat Confirmed";
      case "waitlisted":
        return "On Waitlist";
      case "attended":
        return "Attended";
      case "missed":
        return "Missed";
      default:
        return "Not Booked";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-50 text-green-700 border-green-200";
      case "intermediate":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "advanced":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  const getLiveStatusBadge = (status?: string) => {
    if (!status) return null;

    switch (status) {
      case "live":
        return (
          <span className="inline-flex animate-pulse items-center gap-1 rounded-full bg-red-500 px-2 py-1 text-xs font-medium text-white">
            <Wifi className="h-3 w-3" />
            LIVE
          </span>
        );
      case "upcoming":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#094d88] px-2 py-1 text-xs font-medium text-white">
            <Clock className="h-3 w-3" />
            Upcoming
          </span>
        );
      case "ended":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-500 px-2 py-1 text-xs font-medium text-white">
            <WifiOff className="h-3 w-3" />
            Ended
          </span>
        );
    }
  };

  const handleMarkAttendance = (classItem: ClassApiResponse) => {
    setPendingAttendanceClass(classItem);
    setShowAttendanceConfirmation(true);
  };

  const confirmAttendance = async () => {
    if (!pendingAttendanceClass) return;

    // If attendance is already marked, just redirect to AI chat assistant
    if (isAttendanceMarked(pendingAttendanceClass)) {
      setShowAttendanceConfirmation(false);

      // Store class information for AI chat assistant
      const topicData = {
        subject: getClassSubject(pendingAttendanceClass)?.name ?? "Unknown Subject",
        topic: pendingAttendanceClass.classTopics?.[0]?.topic?.name ?? "General Topic",
        description: pendingAttendanceClass.classTopics?.[0]?.topic?.description ?? "Class description",
        instructor: {
          name: getClassFaculty(pendingAttendanceClass)?.name ?? "Instructor Not Assigned",
          email: getClassFaculty(pendingAttendanceClass)?.email ?? ""
        },
        schedule: {
          date: pendingAttendanceClass.date ?? "",
          time: pendingAttendanceClass.startTime ?? "Time TBD",
          duration: `${pendingAttendanceClass.durationMinutes ?? 0} minutes`
        },
        difficulty: "intermediate"
      };

      localStorage.setItem("currentLearningTopic", JSON.stringify(topicData));
      navigate("/ai-chat-assistant", { state: { topic: topicData } });
      return;
    }

    try {
      // Call the mark attendance API
      const result = await markAttendance({ classId: pendingAttendanceClass.id }).unwrap();

      if (result.data.success) {
        // Store class information for AI chat assistant
        const topicData = {
          subject: getClassSubject(pendingAttendanceClass)?.name ?? "Unknown Subject",
          topic: pendingAttendanceClass.classTopics?.[0]?.topic?.name ?? "General Topic",
          description: pendingAttendanceClass.classTopics?.[0]?.topic?.description ?? "Class description",
          instructor: {
            name: getClassFaculty(pendingAttendanceClass)?.name ?? "Instructor Not Assigned",
            email: getClassFaculty(pendingAttendanceClass)?.email ?? ""
          },
          schedule: {
            date: pendingAttendanceClass.date ?? "",
            time: pendingAttendanceClass.startTime ?? "Time TBD",
            duration: `${pendingAttendanceClass.durationMinutes ?? 0} minutes`
          },
          difficulty: "intermediate"
        };

        localStorage.setItem("currentLearningTopic", JSON.stringify(topicData));

        // Close modal first, then redirect
        setShowAttendanceConfirmation(false);
        setPendingAttendanceClass(null);

        // Redirect to AI chat assistant page
        navigate("/ai-chat-assistant", { state: { topic: topicData } });
      } else {
        // If API call was successful but result indicates failure
        setShowAttendanceConfirmation(false);
        setPendingAttendanceClass(null);
        console.error("Attendance marking failed:", result);
      }
    } catch (error) {
      console.error("Failed to mark attendance:", error);
      // Close modal even on error
      setShowAttendanceConfirmation(false);
      setPendingAttendanceClass(null);
      // You can add toast notification here if needed
    }
  };

  const renderAttendanceButton = (classItem: ClassApiResponse) => {
    const hasMarkedAttendance = isAttendanceMarked(classItem);
    const attendanceStatus = getAttendanceStatus(classItem);
    const dayStatus = getDayStatus(classItem.date);
    const isMarkingThisClass = isMarkingAttendance && pendingAttendanceClass?.id === classItem.id;
  
    // Helper function to check if current time is within class duration
    const isWithinClassTime = (): boolean => {
      if (!classItem.date || !classItem.startTime || !classItem.endTime) {
        return false;
      }
  
      const now = new Date();
      const classDate = new Date(classItem.date);
  
      // Set the class date to today for time comparison
      const classStartTime = new Date(classDate);
      const classEndTime = new Date(classDate);
  
      // Parse start and end times
      const [startHour, startMinute] = classItem.startTime.split(":").map(Number);
      const [endHour, endMinute] = classItem.endTime.split(":").map(Number);
  
      classStartTime.setHours(startHour, startMinute, 0, 0);
      classEndTime.setHours(endHour, endMinute, 0, 0);
  
      return now >= classStartTime && now <= classEndTime;
    };
  
    // Helper function to check if current time is within attendance window (30 minutes after class ends)
    const isWithinAttendanceWindow = (): boolean => {
      if (!classItem.date || !classItem.endTime) {
        return false;
      }
  
      const now = new Date();
      const classDate = new Date(classItem.date);
      const classEndTime = new Date(classDate);
      const attendanceDeadline = new Date(classDate);
  
      const [endHour, endMinute] = classItem.endTime.split(":").map(Number);
      classEndTime.setHours(endHour, endMinute, 0, 0);
      
      // Add 30 minutes to class end time for attendance deadline
      attendanceDeadline.setHours(endHour, endMinute + 30, 0, 0);
  
      // Attendance window is ONLY from class end to 30 minutes after
      return now > classEndTime && now <= attendanceDeadline;
    };
  
    // Don't show attendance button for cancelled classes
    if (classItem.status === "CANCELLED") {
      return (
        <button className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-600">
          <XCircle className="h-4 w-4" />
          Class Cancelled
        </button>
      );
    }
  
    // Only show mark attendance button for today's classes
    if (dayStatus !== "today") {
      if (dayStatus === "yesterday") {
        return (
          <button className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-600">
            <Video className="h-4 w-4" />
            Past Class
          </button>
        );
      } else if (dayStatus === "tomorrow") {
        return (
          <button className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            Upcoming Class
          </button>
        );
      }
    }
  
    // Check attendance window status
    const isInAttendanceWindow = isWithinAttendanceWindow();
    const hasClassEnded = classItem.endTime && new Date() > new Date(`${classItem.date}T${classItem.endTime}`);
    const isAttendanceWindowPassed = hasClassEnded && !isInAttendanceWindow;
  
    return (
      <button
        onClick={() => handleMarkAttendance(classItem)}
        className={`flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm transition-colors ${
          hasMarkedAttendance
            ? attendanceStatus === "PRESENT"
              ? "cursor-default bg-green-500 text-white"
              : attendanceStatus === "LATE"
                ? "cursor-default bg-amber-500 text-white"
                : "cursor-default bg-red-500 text-white"
            : isMarkingThisClass
              ? "cursor-default bg-gray-400 text-white"
              : !hasClassEnded
                ? "cursor-default bg-gray-300 text-gray-600"
                : isAttendanceWindowPassed
                  ? "cursor-default bg-red-100 text-red-600"
                  : "bg-[#10ac8b] text-white hover:bg-[#094d88]" // Only during attendance window
        }`}
        disabled={hasMarkedAttendance || isMarkingThisClass || !isInAttendanceWindow}
      >
        {isMarkingThisClass ? (
          <>
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            Marking...
          </>
        ) : (
          <>
            {hasMarkedAttendance ? (
              attendanceStatus === "PRESENT" ? (
                <CheckCircle className="h-4 w-4" />
              ) : attendanceStatus === "LATE" ? (
                <Clock className="h-4 w-4" />
              ) : (
                <XCircle className="h-4 w-4" />
              )
            ) : !hasClassEnded ? (
              <Clock className="h-4 w-4" />
            ) : isAttendanceWindowPassed ? (
              <XCircle className="h-4 w-4" />
            ) : (
              <CheckCircle className="h-4 w-4" />
            )}
            {hasMarkedAttendance
              ? attendanceStatus === "PRESENT"
                ? "Attendance Marked"
                : attendanceStatus === "LATE"
                  ? "Marked Late"
                  : "Absent"
              : !hasClassEnded
                ? "Class In Progress"
                : isAttendanceWindowPassed
                  ? "Attendance Window Closed"
                  : "Mark Attendance"} {/* Only available in 30-min window after class */}
          </>
        )}
      </button>
    );
  };

  // Reset page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchQuery]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && showAttendanceConfirmation && !isMarkingAttendance) {
        setShowAttendanceConfirmation(false);
        setPendingAttendanceClass(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [showAttendanceConfirmation, isMarkingAttendance]);

  const filteredClasses = classes.filter((classItem) => {
    const matchesSubject = selectedSubject === "all" || getClassSubject(classItem)?.name === selectedSubject;
    const matchesSearch =
      (classItem.classTopics?.[0]?.topic?.name?.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ?? false) ||
      (getClassFaculty(classItem)?.name?.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ?? false);
    // Remove day filtering since API already filters by schedule type
    return matchesSubject && matchesSearch;
  });

  // Calculate stats
  const todayClasses = classes.filter((c) => getDayStatus(c.date) === "today");
  const totalClassesToday = todayClasses.length;
  const bookedToday = todayClasses.length; // Since we're not tracking booking status, show total as booked
  const upcomingClasses = classes.filter((c) => getDayStatus(c.date) === "today" || getDayStatus(c.date) === "tomorrow");

  // Error boundary for rendering
  if (!classes || !Array.isArray(classes)) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <div className="text-center">
              <AlertCircle className="mx-auto mb-3 h-12 w-12 text-red-400" />
              <p className="mb-2 text-red-600">Unable to load classes data</p>
              <button onClick={() => refetch()} className="rounded-lg bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700">
                Try Again
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header with Stats */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Classes</h1>
              <p className="mt-1 text-gray-600">Track your learning journey</p>
            </div>
            <div className="flex gap-6">
              {/* <div className="text-center">
                  <div className="text-2xl font-bold text-[#094d88]">
                    {bookedToday}/{totalClassesToday}
                  </div>
                  <div className="text-sm text-gray-600">Classes Booked Today</div>
                </div> */}
              <div className="text-center">
                <div className="text-2xl font-bold text-[#10ac8b]">{classesData?.data?.upcomingClasses ?? 0}</div>
                <div className="text-sm text-gray-600">Upcoming Classes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">
                  <Trophy className="inline h-6 w-6" /> {classesData?.data?.classesThisWeek ?? 0}
                </div>
                <div className="text-sm text-gray-600">Classes This Week</div>
              </div>
              {/* <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    <Star className="inline h-6 w-6" /> 4.8
                  </div>
                  <div className="text-sm text-gray-600">Avg. Rating</div>
                </div> */}
            </div>
          </div>

          {/* Quick Actions */}
          {/* <div className="flex gap-3">
              <button className="flex items-center gap-2 rounded-lg bg-[#094d88]/10 px-4 py-2 text-sm font-medium text-[#094d88] transition-colors hover:bg-[#094d88]/20">
                <Download className="h-4 w-4" />
                Download Schedule
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-[#10ac8b]/10 px-4 py-2 text-sm font-medium text-[#10ac8b] transition-colors hover:bg-[#10ac8b]/20">
                <Share2 className="h-4 w-4" />
                Share Progress
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-100">
                <Award className="h-4 w-4" />
                View Achievements
              </button>
            </div> */}
        </div>

        {/* Day Selector */}
        <div className="flex gap-2 rounded-xl bg-white p-2 shadow-sm">
          {(["yesterday", "today", "tomorrow"] as const).map((day) => (
            <button
              key={day}
              onClick={() => {
                setSelectedDay(day);
                setCurrentPage(1); // Reset to first page when changing day
              }}
              className={`flex-1 rounded-lg px-4 py-3 font-medium transition-all ${
                selectedDay === day ? "bg-[#094d88] text-white shadow-lg" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <div className="text-sm">{day.charAt(0).toUpperCase() + day.slice(1)}</div>
              <div className="mt-1 text-xs opacity-80">
                {day === "yesterday" && yesterday.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                {day === "today" && today.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                {day === "tomorrow" && tomorrow.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </div>
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="min-w-[300px] flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
              <input
                type="text"
                placeholder="Search by topic or instructor..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border-2 border-gray-200 py-2 pl-10 pr-4 transition-all focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <select
                value={selectedSubject}
                onChange={(e) => {
                  const selectedValue = e.target.value;
                  setSelectedSubject(selectedValue);

                  // Find the subject ID for the selected subject name
                  if (selectedValue === "all") {
                    setSelectedSubjectId("");
                  } else {
                    const selectedSubjectData = subjectsData?.data?.rows?.find((subject) => subject.name === selectedValue);
                    setSelectedSubjectId(selectedSubjectData?.id || "");
                  }

                  setCurrentPage(1); // Reset to first page when changing subject
                }}
                disabled={isSubjectsLoading}
                className="rounded-lg border-2 border-gray-200 px-4 py-2 transition-all focus:border-[#094d88] focus:ring focus:ring-[#094d88]/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="all">{isSubjectsLoading ? "Loading subjects..." : "All Subjects"}</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              {!isSubjectsLoading && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#094d88] text-xs text-white">
                  {totalSubjects}
                </span>
              )}
            </div>
            {/* <button className="flex items-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]">
              <Filter className="h-4 w-4" />
              More Filters
            </button> */}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="col-span-2 rounded-xl bg-white py-12 text-center">
            <div className="mx-auto mb-3 h-12 w-12 animate-spin rounded-full border-4 border-[#094d88] border-t-transparent"></div>
            <p className="text-gray-600">Loading classes...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="col-span-2 rounded-xl border border-red-200 bg-red-50 py-12 text-center">
            <AlertCircle className="mx-auto mb-3 h-12 w-12 text-red-400" />
            <p className="mb-2 text-red-600">Failed to load classes</p>
            <button onClick={() => refetch()} className="rounded-lg bg-red-600 px-4 py-2 text-white transition-colors hover:bg-red-700">
              Try Again
            </button>
          </div>
        )}

        {/* Classes Grid */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredClasses.length === 0 ? (
              <div className="col-span-2 rounded-xl bg-white py-12 text-center">
                <Activity className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                <p className="text-gray-600">No classes found for the selected filters</p>
              </div>
            ) : (
              filteredClasses.map((classItem) => (
                <div
                  key={classItem.id}
                  className={`group relative overflow-hidden rounded-xl border border-gray-100 bg-white shadow transition-all hover:shadow-lg ${
                    classItem.status === "CANCELLED" ? "opacity-60" : ""
                  }`}
                >
                  {/* Status Accent Bar */}
                  <div
                    className={`absolute left-0 top-0 h-full w-1 ${
                      classItem.status === "CANCELLED"
                        ? "bg-red-500"
                        : getDayStatus(classItem.date) === "today"
                          ? "bg-[#10ac8b]"
                          : getDayStatus(classItem.date) === "tomorrow"
                            ? "bg-[#094d88]"
                            : "bg-gray-300"
                    }`}
                  />

                  <div className="flex flex-col gap-4 p-6 pl-8">
                    {/* Subject & Status */}
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#094d88]/10 px-3 py-1 text-xs font-medium text-[#094d88]">
                        {getClassSubject(classItem)?.name ?? "Unknown Subject"}
                      </span>
                      {classItem.status === "CANCELLED" && (
                        <span className="flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                          <XCircle className="h-3 w-3" />
                          Cancelled
                        </span>
                      )}
                      {getLiveStatusBadge(getLiveStatus(classItem.date, classItem.startTime, classItem.endTime))}
                      {classItem.isBackupFacultyEnabled && (
                        <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">
                          <Users className="h-3 w-3" />
                          Backup Faculty
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="mb-1 text-lg font-semibold text-gray-900 transition-colors group-hover:text-[#094d88]">
                        {classItem.classTopics?.[0]?.topic?.name ?? "General Topic"}
                      </h3>
                      <p className="line-clamp-2 text-sm text-gray-600">
                        {classItem.classTopics?.[0]?.topic?.description ?? "Class description"}
                      </p>
                    </div>

                    {/* Schedule & Mode */}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="h-4 w-4 text-[#094d88]" />
                        {classItem.date
                          ? new Date(classItem.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
                          : "Date TBD"}
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <Clock className="h-4 w-4 text-[#094d88]" />
                        {classItem.startTime ?? "Time TBD"} - {classItem.endTime ?? "End Time TBD"}
                      </div>
                      <div className="flex items-center gap-2 text-gray-700">
                        <Activity className="h-4 w-4 text-[#10ac8b]" />
                        {classItem.mode === "ONLINE" ? "Online" : "Offline"}
                      </div>
                    </div>

                    {/* Mode Details */}
                    <div className="flex items-center gap-2 text-xs text-blue-700">
                      {classItem.mode === "ONLINE" ? (
                        <>
                          {classItem.meetingUrl && (
                            <span>
                              <span className="font-semibold">URL:</span>{" "}
                              <a href={classItem.meetingUrl} target="_blank" rel="noopener noreferrer" className="underline">
                                {classItem.meetingUrl}
                              </a>
                            </span>
                          )}
                          {classItem.meetingId && (
                            <span>
                              <span className="font-semibold">ID:</span> {classItem.meetingId}
                            </span>
                          )}
                          {classItem.meetingPassword && (
                            <span>
                              <span className="font-semibold">Pass:</span> {classItem.meetingPassword}
                            </span>
                          )}
                          {!classItem.meetingUrl && !classItem.meetingId && !classItem.meetingPassword && <span>No meeting info</span>}
                        </>
                      ) : (
                        <>
                          <MapPin className="h-4 w-4 text-[#094d88]" />
                          <span>
                            <span className="font-semibold">Location:</span> {classItem.location || "Not specified"}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Instructor */}
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#094d88] to-[#10ac8b] ring-2 ring-white">
                        <span className="text-sm font-semibold text-white">
                          {getClassFaculty(classItem)?.name
                            ? getClassFaculty(classItem)!
                                .name.split(" ")
                                .map((n: string) => n[0])
                                .join("")
                                .toUpperCase()
                            : "NA"}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{getClassFaculty(classItem)?.name ?? "Instructor Not Assigned"}</div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 flex gap-2">
                      {renderAttendanceButton(classItem)}
                      {getDayStatus(classItem.date) === "yesterday" && (
                        <button className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-200">
                          <Video className="h-4 w-4" />
                          Watch Recording
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Upcoming Classes Alert */}
        {/* {selectedDay === "today" && (
          <div className="flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <Bell className="h-5 w-5 flex-shrink-0 text-amber-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-amber-900">Next Class Alert</p>
              <p className="mt-0.5 text-xs text-amber-700">
                {filteredClasses.find((c) => getLiveStatus(c.date, c.startTime, c.endTime) === "upcoming")?.classTopics?.[0]?.topic?.name ?? "Next class"} starts at{" "}
                {filteredClasses.find((c) => getLiveStatus(c.date, c.startTime, c.endTime) === "upcoming")?.startTime ?? "soon"}
              </p>
            </div>
            <button className="text-sm font-medium text-amber-600 hover:text-amber-700">Set Reminder</button>
          </div>
        )} */}

        {/* Pagination */}
        {!isLoading && !error && classesData?.data?.count && classesData.data.count > currentLimit ? 
          <div className="flex items-center justify-center gap-2 rounded-xl bg-white p-4 shadow-sm">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, Math.ceil(classesData.data.count / currentLimit)) }, (_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      currentPage === pageNum ? "bg-[#094d88] text-white" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(Math.ceil(classesData.data.count / currentLimit), currentPage + 1))}
              disabled={currentPage === Math.ceil(classesData.data.count / currentLimit)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div> :""
        }
      </div>

      {/* Attendance Confirmation Modal */}
      {showAttendanceConfirmation && pendingAttendanceClass && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
          onClick={() => {
            if (!isMarkingAttendance) {
              setShowAttendanceConfirmation(false);
              setPendingAttendanceClass(null);
            }
          }}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white p-6"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Mark Attendance</h3>

            <div className="mb-6 rounded-lg border border-[#094d88]/10 bg-gradient-to-r from-[#094d88]/5 to-[#10ac8b]/5 p-4">
              <div className="mb-1 font-medium text-[#094d88]">{getClassSubject(pendingAttendanceClass)?.name ?? "Unknown Subject"}</div>
              <div className="mb-3 text-lg font-semibold text-gray-900">
                {pendingAttendanceClass.classTopics?.[0]?.topic?.name ?? "General Topic"}
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#094d88]" />
                  <span>{getClassFaculty(pendingAttendanceClass)?.name ?? "Instructor Not Assigned"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#094d88]" />
                  <span>
                    {pendingAttendanceClass.startTime ?? "Time TBD"} • {pendingAttendanceClass.durationMinutes ?? 0} minutes
                  </span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              {isAttendanceMarked(pendingAttendanceClass) ? (
                <div
                  className={`mb-3 rounded-lg border p-3 ${
                    getAttendanceStatus(pendingAttendanceClass) === "PRESENT"
                      ? "border-green-300 bg-green-50"
                      : getAttendanceStatus(pendingAttendanceClass) === "LATE"
                        ? "border-amber-300 bg-amber-50"
                        : "border-red-300 bg-red-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {getAttendanceStatus(pendingAttendanceClass) === "PRESENT" && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {getAttendanceStatus(pendingAttendanceClass) === "LATE" && <Clock className="h-5 w-5 text-amber-600" />}
                    {getAttendanceStatus(pendingAttendanceClass) === "ABSENT" && <XCircle className="h-5 w-5 text-red-600" />}
                    <div>
                      <p
                        className={`text-sm font-medium ${
                          getAttendanceStatus(pendingAttendanceClass) === "PRESENT"
                            ? "text-green-700"
                            : getAttendanceStatus(pendingAttendanceClass) === "LATE"
                              ? "text-amber-700"
                              : "text-red-700"
                        }`}
                      >
                        Attendance Already Marked
                      </p>
                      <p className="text-xs text-gray-600">
                        You marked attendance as {getAttendanceStatus(pendingAttendanceClass)} at{" "}
                        {getAttendanceTime(pendingAttendanceClass)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mb-3 text-gray-700">Are you ready to mark your attendance and join the AI-powered learning session?</p>
              )}
              {/* <div className="rounded-lg border border-[#10ac8b]/30 bg-[#10ac8b]/10 p-3">
                <div className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-5 w-5 text-[#10ac8b]" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-900">AI Chat Assistant</div>
                    <p className="mt-1 text-xs text-gray-600">
                      You'll be redirected to your personalized AI learning assistant for this topic.
                    </p>
                  </div>
                </div>
              </div> */}
            </div>

            <div className="flex gap-3">
              <button
                onClick={confirmAttendance}
                disabled={isMarkingAttendance || isAttendanceMarked(pendingAttendanceClass)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-3 font-medium text-white transition-colors ${
                  isMarkingAttendance
                    ? "cursor-not-allowed bg-gray-400"
                    : isAttendanceMarked(pendingAttendanceClass)
                      ? getAttendanceStatus(pendingAttendanceClass) === "PRESENT"
                        ? "cursor-not-allowed bg-green-500"
                        : getAttendanceStatus(pendingAttendanceClass) === "LATE"
                          ? "cursor-not-allowed bg-amber-500"
                          : "cursor-not-allowed bg-red-500"
                      : "bg-[#10ac8b] hover:bg-[#094d88]"
                }`}
              >
                {isMarkingAttendance ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Marking Attendance...
                  </>
                ) : isAttendanceMarked(pendingAttendanceClass) ? (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Attendance Already Marked
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Mark Attendance & Start Learning
                  </>
                )}
              </button>
              <button
                onClick={() => {
                  setShowAttendanceConfirmation(false);
                  setPendingAttendanceClass(null);
                }}
                disabled={isMarkingAttendance}
                className={`rounded-lg px-4 py-3 font-medium transition-colors ${
                  isMarkingAttendance ? "cursor-not-allowed bg-gray-200 text-gray-400" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
