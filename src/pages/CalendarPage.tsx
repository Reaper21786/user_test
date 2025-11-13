import { endOfMonth, startOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, addHours } from "date-fns";
import { gapi } from "gapi-script";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { EventSidebar } from "../components/calendar/EventSidebar";
import NewEventModal from "../components/NewEventModal";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { Event } from "../types/event";
// import API_BASE
import axios from "axios";

interface GoogleEvent {
  id: string;
  summary: string;
  description?: string;
  start: {
    dateTime: string;
  };
  end: {
    dateTime: string;
  };
  location?: string;
  type?: string;
  meetingUrl?: string;
  meetingPassword?: string;
}

interface ApiClass {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  type: string;
  mode: string;
  location: string;
  status: string;
  classBatch: {
    id: string;
    name: string;
    code: string;
  };
  classTopics: Array<{
    id: string;
    topicId: string;
    topic: {
      id: string;
      name: string;
      description: string;
    };
  }>;
  meetingUrl?: string;
  meetingId?: string;
  meetingPassword?: string;
}

interface ApiResponse {
  error: boolean;
  message: string;
  data: {
    classes: ApiClass[];
    exams: any[];
  };
  status: number;
}

const CLIENT_ID = "735424135906-rlg74i6cbl4chc7jdkhtgt9j0jolpjcn.apps.googleusercontent.com";
const API_KEY = "AIzaSyCiPkcXq_j9dHzP32x60KaMRjHxk_u1EqI";

const SCOPES = "https://www.googleapis.com/auth/calendar";

export function CalendarPage() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [events, setEvents] = useState<GoogleEvent[]>([]);
  const [apiClasses, setApiClasses] = useState<ApiClass[]>([]);
  const [isLoadingClasses, setIsLoadingClasses] = useState(false);
  const apiUrl = import.meta.env.VITE_REACT_APP_API_URL;

  useEffect(() => {
    const initClient = () => {
      gapi.client
        .init({
          apiKey: API_KEY,
          clientId: CLIENT_ID,
          discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"],
          scope: SCOPES
        })
        .then(() => {
          const auth = gapi.auth2.getAuthInstance();
          // Get the token if user is signed in
          if (auth.isSignedIn.get()) {
            const currentUser = auth.currentUser.get();
            const authResponse = currentUser.getAuthResponse();
            localStorage.setItem("gapi_token", authResponse.access_token);
            localStorage.setItem("gapi_token_expiry", authResponse.expires_at.toString());
          }

          // Listen for sign-in state changes
          auth.isSignedIn.listen((isSignedIn: boolean) => {
            if (isSignedIn) {
              const currentUser = auth.currentUser.get();
              const authResponse = currentUser.getAuthResponse();
              localStorage.setItem("gapi_token", authResponse.access_token);
              localStorage.setItem("gapi_token_expiry", authResponse.expires_at.toString());
            } else {
              localStorage.removeItem("gapi_token");
              localStorage.removeItem("gapi_token_expiry");
            }
            setIsSignedIn(isSignedIn);
          });

          setIsSignedIn(auth.isSignedIn.get());
          if (auth.isSignedIn.get()) {
            fetchEvents();
          }
        })
        .catch((error: Error) => console.error("Error initializing GAPI client: ", error));
    };

    gapi.load("client:auth2", initClient);
  }, []);

  const fetchEvents = async () => {
    try {
      if (!isTokenValid()) {
        await refreshToken();
      }
      const startOfMonthDate = startOfMonth(currentMonth).toISOString();
      const endOfMonthDate = endOfMonth(currentMonth).toISOString();

      const response = await gapi.client.calendar.events.list({
        calendarId: "primary",
        timeMin: startOfMonthDate,
        timeMax: endOfMonthDate,
        showDeleted: false,
        singleEvents: true,
        orderBy: "startTime"
      });

      const items = response.result.items as GoogleEvent[]; // Type assertion
      setEvents(items || []);
    } catch (error) {
      console.error("Error fetching events: ", error);
    }
  };

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);
  const [activeView, setActiveView] = useState<"month" | "week" | "day">("month");
  const [syncInProgress, setSyncInProgress] = useState<"google" | "apple" | null>(null);

  useEffect(() => {
    getEvents();
  }, [currentMonth]);

  // /*GET EVENTS*/
  const getEvents = async () => {
    try {
      setIsLoadingClasses(true);
      const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
      ];

      const data = {
        type: "MONTHLY",
        month: monthNames[currentMonth.getMonth()],
        year: currentMonth.getFullYear()
      };

      const response = await axios.post<ApiResponse>(`${apiUrl}api/v1/calender/all-events`, data);

      if (response.data.error === false && response.data.data.classes) {
        setApiClasses(response.data.data.classes);
      }
    } catch (error) {
      console.error("Error fetching classes:", error);
      // toast.error("Failed to load classes");
    } finally {
      setIsLoadingClasses(false);
    }
  };

  // Convert API classes to Event format
  const convertApiClassToEvent = (apiClass: ApiClass): Event => {
    const classDate = new Date(apiClass.date);
    const startDateTime = new Date(`${apiClass.date}T${apiClass.startTime}`);
    const endDateTime = new Date(`${apiClass.date}T${apiClass.endTime}`);

    return {
      id: apiClass.id,
      title: `${apiClass.type} - ${apiClass.classTopics.map((t) => t.topic.name).join(", ")}`,
      type: apiClass.type.toLowerCase() as any,
      time: apiClass.startTime,
      description: apiClass.classTopics.map((t) => t.topic.description).join(", "),
      duration: `${apiClass.durationMinutes} minutes`,
      location: apiClass.location,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
      },
      mode: apiClass.mode,
      status: apiClass.status,
      batchName: apiClass.classBatch.name,
      meetingUrl: apiClass.meetingUrl,
      meetingId: apiClass.meetingId,
      meetingPassword: apiClass.meetingPassword
    };
  };

  const getEventsForDate = (date: Date): Event[] => {
    const googleEvents = events
      .filter((event: GoogleEvent) => {
        if (!event.start?.dateTime || !event.end?.dateTime) return false;
        const eventStartDate = new Date(event.start.dateTime);
        const eventEndDate = new Date(event.end.dateTime);

        return date >= eventStartDate && date <= eventEndDate;
      })
      .map((event) => ({
        id: event.id,
        title: event.summary,
        type: event.type || "class",
        time: new Date(event.start.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        description: event.description || "",
        duration: event.end?.dateTime
          ? `${Math.round((new Date(event.end.dateTime).getTime() - new Date(event.start.dateTime).getTime()) / (1000 * 60))} minutes`
          : undefined,
        location: event.location,
        start: event.start,
        end: event.end,
        mettingUrl: event.meetingUrl,
        meetingPassword: event.meetingPassword
      }));

    // Convert API classes to events and filter by date
    const apiEvents = apiClasses
      .filter((apiClass) => {
        const classDate = new Date(apiClass.date);
        return classDate.toDateString() === date.toDateString();
      })
      .map(convertApiClassToEvent);

    // Combine Google events and API events
    return [...googleEvents, ...apiEvents];
  };

  const handleSyncCalendar = async (provider: "google" | "apple") => {
    setSyncInProgress(provider);
    try {
      gapi.auth2.getAuthInstance().signIn().then(fetchEvents);
      // In a real app, this would integrate with the respective calendar APIs
      // await new Promise(resolve => setTimeout(resolve, 2000)); // Simulated API call

      // Show success message
      // alert(`Successfully synced with ${provider === 'google' ? 'Google' : 'Apple'} Calendar`);
    } catch (error) {
      console.error(`Error syncing with ${provider} calendar:`, error);
      alert(`Failed to sync with ${provider === "google" ? "Google" : "Apple"} Calendar. Please try again.`);
    } finally {
      setSyncInProgress(null);
      setShowSyncModal(false);
    }
  };

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push({
        date: null,
        key: `empty-${i}`
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
      days.push({
        date,
        key: `day-${i}`
      });
    }

    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;
    for (let i = days.length; i < totalCells; i++) {
      days.push({
        date: null,
        key: `empty-end-${i}`
      });
    }

    return days;
  };

  const generateWeekDays = () => {
    const weekStart = startOfWeek(currentMonth);
    const weekEnd = endOfWeek(currentMonth);
    return eachDayOfInterval({ start: weekStart, end: weekEnd });
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let i = 0; i < 24; i++) {
      slots.push(format(addHours(new Date().setHours(0, 0, 0, 0), i), "h:mm a"));
    }
    return slots;
  };

  const renderWeekView = () => {
    const weekDays = generateWeekDays();
    const timeSlots = generateTimeSlots();
    const today = new Date();

    return (
      <div className="overflow-auto">
        <div className="min-w-full">
          {/* Week header */}
          <div className="grid grid-cols-8 border-b">
            <div className="border-r p-2 text-center font-medium text-gray-600">Time</div>
            {weekDays.map((day) => {
              const isToday = day.toDateString() === today.toDateString();
              return (
                <div key={day.toString()} className={`p-2 text-center ${isToday ? "bg-[#094d88]/10" : ""}`}>
                  <div className="font-medium text-gray-600">{format(day, "EEE")}</div>
                  <div className={`text-sm ${isToday ? "font-semibold text-[#094d88]" : "text-gray-500"}`}>{format(day, "MMM d")}</div>
                </div>
              );
            })}
          </div>
          {/* Time slots */}
          <div className="divide-y">
            {timeSlots.map((time) => (
              <div key={time} className="grid grid-cols-8">
                <div className="border-r p-2 text-sm text-gray-600">{time}</div>
                {weekDays.map((day) => {
                  const isToday = day.toDateString() === today.toDateString();
                  const currentDateTime = new Date(day.setHours(parseInt(time)));
                  const dayEvents = getEventsForDate(currentDateTime);
                  return (
                    <div key={`${day}-${time}`} className={`min-h-[60px] border-r p-2 ${isToday ? "bg-[#094d88]/5" : ""}`}>
                      {dayEvents.map((event) => (
                        <div
                          key={event.id}
                          className={`mb-1 truncate rounded px-1 py-0.5 text-xs ${
                            event.type === "class" || event.type === "lecture"
                              ? "bg-indigo-100 text-indigo-700"
                              : event.type === "test"
                                ? "bg-red-100 text-red-700"
                                : event.type === "seminar"
                                  ? "bg-green-100 text-green-700"
                                  : event.type === "workshop"
                                    ? "bg-purple-100 text-purple-700"
                                    : event.type === "tutorial"
                                      ? "bg-orange-100 text-orange-700"
                                      : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="truncate">{event.title}</span>
                            {event.mode === "ONLINE" && <div className="ml-1 h-2 w-2 rounded-full bg-green-500" title="Online Class" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const timeSlots = generateTimeSlots();

    return (
      <div className="overflow-auto">
        <div className="min-w-full">
          {/* Day header */}
          <div className="grid grid-cols-2 border-b">
            <div className="border-r p-2 text-center font-medium text-gray-600">Time</div>
            <div className="p-2 text-center font-medium text-gray-600">{format(currentMonth, "EEEE, MMMM dd")}</div>
          </div>
          {/* Time slots */}
          <div className="divide-y">
            {timeSlots.map((time) => {
              const currentDateTime = new Date(currentMonth.setHours(parseInt(time)));
              const dayEvents = getEventsForDate(currentDateTime);
              return (
                <div key={time} className="grid grid-cols-2">
                  <div className="border-r p-2 text-sm text-gray-600">{time}</div>
                  <div className="min-h-[60px] p-2">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className={`mb-1 truncate rounded px-2 py-1 text-sm ${
                          event.type === "class" || event.type === "lecture"
                            ? "bg-indigo-100 text-indigo-700"
                            : event.type === "test"
                              ? "bg-red-100 text-red-700"
                              : event.type === "seminar"
                                ? "bg-green-100 text-green-700"
                                : event.type === "workshop"
                                  ? "bg-purple-100 text-purple-700"
                                  : event.type === "tutorial"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="truncate">{event.title}</span>
                          {event.mode === "ONLINE" && <div className="ml-1 h-2 w-2 rounded-full bg-green-500" title="Online Class" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderEventIndicators = (date: Date) => {
    const dateEvents = getEventsForDate(date);
    if (!dateEvents.length) return null;

    return (
      <div className="mt-1 flex flex-col gap-1">
        {dateEvents.slice(0, 2).map((event, index) => (
          <div
            key={event.id}
            className={`truncate rounded px-1 py-0.5 text-xs ${
              event.type === "class" || event.type === "lecture"
                ? "bg-indigo-100 text-indigo-700"
                : event.type === "test"
                  ? "bg-red-100 text-red-700"
                  : event.type === "seminar"
                    ? "bg-green-100 text-green-700"
                    : event.type === "workshop"
                      ? "bg-purple-100 text-purple-700"
                      : event.type === "tutorial"
                        ? "bg-orange-100 text-orange-700"
                        : "bg-blue-100 text-blue-700"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="truncate">
                {event.time} {event.title}
              </span>
              {event.mode === "ONLINE" && <div className="ml-1 h-2 w-2 rounded-full bg-green-500" title="Online Class" />}
            </div>
          </div>
        ))}
        {dateEvents.length > 2 && <div className="px-1 text-xs text-gray-500">+{dateEvents.length - 2} more</div>}
      </div>
    );
  };

  useEffect(() => {
    if (isSignedIn) {
      fetchEvents();
    }
  }, [currentMonth, isSignedIn]);

  useEffect(() => {
    if (isSignedIn) {
      const refreshInterval = setInterval(
        () => {
          if (!isTokenValid()) {
            refreshToken();
          }
        },
        5 * 60 * 1000
      ); // Check every 5 minutes

      return () => clearInterval(refreshInterval);
    }
  }, [isSignedIn]);

  const handleEventSubmit = async (values: Event): Promise<void> => {
    try {
      if (!values.start?.dateTime || !values.end?.dateTime) {
        throw new Error("Start and end times are required");
      }
      const startDate = new Date(values.start.dateTime);
      const endDate = new Date(values.end.dateTime);

      const eventToCreate = {
        summary: values.title,
        description: values.description,
        start: {
          dateTime: startDate.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        end: {
          dateTime: endDate.toISOString(),
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone
        }
      };

      await gapi.client.calendar.events.insert({
        calendarId: "primary",
        resource: eventToCreate
      });

      fetchEvents();
      setShowEventModal(false);
    } catch (error) {
      console.error("Error adding event: ", error);
    }
  };

  const handleDisconnect = () => {
    gapi.auth2
      .getAuthInstance()
      .signOut()
      .then(() => {
        localStorage.removeItem("gapi_token");
        localStorage.removeItem("gapi_token_expiry");
        setEvents([]);
        setShowSyncModal(false);
      });
  };

  // Add this function to check token validity
  const isTokenValid = (): boolean => {
    const tokenExpiry = localStorage.getItem("gapi_token_expiry");
    if (!tokenExpiry) return false;

    // Add 5 minute buffer before expiry
    return Number(tokenExpiry) > Date.now() + 5 * 60 * 1000;
  };

  // Add this function to refresh token
  const refreshToken = async () => {
    try {
      const auth = gapi.auth2.getAuthInstance();
      if (auth.isSignedIn.get()) {
        const currentUser = auth.currentUser.get();
        const authResponse = await currentUser.reloadAuthResponse();
        localStorage.setItem("gapi_token", authResponse.access_token);
        localStorage.setItem("gapi_token_expiry", authResponse.expires_at.toString());
      }
    } catch (error) {
      console.error("Error refreshing token:", error);
      handleDisconnect();
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Calendar</h1>
          <div className="flex gap-4">
            {isLoadingClasses && (
              <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
                <span>Loading Classes...</span>
              </div>
            )}
            {/* {isSignedIn ? (
              <>
                <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-2 text-green-700">
                  <CalendarIcon className="h-4 w-4" />
                  <span>Calendar Synced</span>
                </div>
                <button
                  onClick={() => setShowEventModal(true)}
                  className="flex items-center gap-2 rounded-lg bg-[#094d88] px-4 py-2 text-white transition-colors hover:bg-[#10ac8b]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Event</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowSyncModal(true)}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 transition-colors hover:bg-gray-50"
                >
                  <CalendarIcon className="h-4 w-4" />
                  <span>Sync Calendar</span>
                </button>
                <button
                  disabled
                  title="Please sync calendar first"
                  className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-gray-300 px-4 py-2 text-gray-500"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Event</span>
                </button>
              </>
            )} */}
          </div>
        </div>

        <div className="rounded-xl bg-white shadow-sm">
          <div className="border-b border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setCurrentMonth((prev) => {
                      const newDate = new Date(prev);
                      newDate.setMonth(prev.getMonth() - 1);
                      return newDate;
                    });
                  }}
                  className="rounded-lg p-2 transition-colors hover:bg-gray-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <h2 className="text-lg font-semibold">{currentMonth.toLocaleString("default", { month: "long", year: "numeric" })}</h2>
                <button
                  onClick={() => {
                    setCurrentMonth((prev) => {
                      const newDate = new Date(prev);
                      newDate.setMonth(prev.getMonth() + 1);
                      return newDate;
                    });
                  }}
                  className="rounded-lg p-2 transition-colors hover:bg-gray-100"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveView("month")}
                  className={`rounded-lg px-3 py-1 transition-colors ${
                    activeView === "month" ? "bg-[#094d88] text-white" : "hover:bg-gray-100"
                  }`}
                >
                  Month
                </button>
                <button
                  onClick={() => setActiveView("week")}
                  className={`rounded-lg px-3 py-1 transition-colors ${
                    activeView === "week" ? "bg-[#094d88] text-white" : "hover:bg-gray-100"
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setActiveView("day")}
                  className={`rounded-lg px-3 py-1 transition-colors ${
                    activeView === "day" ? "bg-[#094d88] text-white" : "hover:bg-gray-100"
                  }`}
                >
                  Day
                </button>
              </div>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="p-6">
            {activeView === "month" ? (
              <>
                {/* Existing month view code */}
                <div className="mb-4 grid grid-cols-7">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="text-center font-medium text-gray-600">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {generateCalendarDays().map(({ date, key }) => {
                    if (!date) {
                      return <div key={key} className="aspect-square rounded-lg bg-gray-50 p-2" />;
                    }

                    const isToday = date.toDateString() === new Date().toDateString();
                    const isSelected = selectedDate?.toDateString() === date.toDateString();

                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedDate(date)}
                        className={`aspect-square rounded-lg p-2 transition-all ${
                          isSelected
                            ? "scale-105 bg-[#094d88] text-white shadow-lg"
                            : isToday
                              ? "bg-[#094d88]/10 text-[#094d88]"
                              : "hover:bg-gray-50"
                        }`}
                      >
                        <div className="mb-1 text-right font-medium">{date.getDate()}</div>
                        {renderEventIndicators(date)}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : activeView === "week" ? (
              renderWeekView()
            ) : (
              renderDayView()
            )}
          </div>
          {selectedDate && activeView === "month" && (
            <EventSidebar selectedDate={selectedDate} events={getEventsForDate(selectedDate)} onClose={() => setSelectedDate(null)} />
          )}
        </div>

        {/* Calendar Sync Modal */}
        {showSyncModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6">
              <h3 className="mb-6 text-xl font-semibold">Calendar Status</h3>
              {isSignedIn ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl border-2 border-green-200 bg-green-50 p-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                      <CalendarIcon className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-green-700">Calendar Synced</div>
                      <div className="text-sm text-green-600">Your calendar is currently synced with Google Calendar</div>
                    </div>
                  </div>
                  <button
                    onClick={handleDisconnect}
                    className="w-full rounded-lg bg-red-50 px-4 py-2 text-red-600 transition-colors hover:bg-red-100"
                  >
                    Disconnect Calendar
                  </button>
                  <button
                    onClick={() => setShowSyncModal(false)}
                    className="w-full rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <button
                    onClick={() => handleSyncCalendar("google")}
                    disabled={syncInProgress !== null}
                    className="flex w-full items-center gap-4 rounded-xl border-2 border-gray-200 bg-white p-4 transition-colors hover:border-[#094d88] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
                      <svg className="h-6 w-6 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.372 0 0 5.373 0 12s5.372 12 12 12c6.627 0 12-5.373 12-12S18.627 0 12 0zm.14 19.018c-3.868 0-7-3.14-7-7.018 0-3.878 3.132-7.018 7-7.018 1.89 0 3.47.697 4.682 1.829l-1.974 1.978v-.004c-.735-.702-1.667-1.062-2.708-1.062-2.31 0-4.187 1.956-4.187 4.273 0 2.315 1.877 4.277 4.187 4.277 2.096 0 3.522-1.202 3.816-2.852H12.14v-2.737h6.585c.088.47.135.96.135 1.474 0 4.01-2.677 6.86-6.72 6.86z" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-medium">Google Calendar</div>
                      <div className="text-sm text-gray-600">Sync with your Google account</div>
                    </div>
                    {syncInProgress === "google" && (
                      <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#094d88] border-t-transparent" />
                    )}
                  </button>

                  <button
                    onClick={() => setShowSyncModal(false)}
                    className="mt-6 w-full rounded-lg bg-gray-100 px-4 py-2 transition-colors hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {showEventModal && <NewEventModal handleEventSubmit={handleEventSubmit} handleClose={() => setShowEventModal(false)} />}
      </div>
    </DashboardLayout>
  );
}
