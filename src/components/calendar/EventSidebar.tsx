import { Calendar, MapPin, Users } from "lucide-react";
import { Event } from "../../types/event";

interface EventSidebarProps {
  selectedDate: Date;
  events: Event[];
  onClose: () => void;
}

export const EventSidebar = ({ selectedDate, events, onClose }: EventSidebarProps) => {
  const formattedDate = selectedDate.toLocaleDateString("default", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const renderEventDetails = (event: Event) => (
    console.log(event, "eventevent"),
    (
      <div
        className={`mb-3 rounded-lg border-l-4 bg-white p-4 shadow-sm transition-shadow hover:shadow-md ${
          event.type === "class" || event.type === "lecture"
            ? "border-indigo-600"
            : event.type === "test"
              ? "border-red-600"
              : event.type === "seminar"
                ? "border-green-600"
                : event.type === "workshop"
                  ? "border-purple-600"
                  : event.type === "tutorial"
                    ? "border-orange-600"
                    : "border-blue-600"
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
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
                {(event.type || "event").charAt(0).toUpperCase() + (event.type || "event").slice(1)}
              </span>
              {event.subject && <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-700">{event.subject}</span>}
              {event.mode && (
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium ${
                    event.mode === "ONLINE" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {event.mode}
                </span>
              )}
            </div>
            <h4 className="mt-2 font-medium">{event.title}</h4>
            <p className="mt-1 text-sm text-gray-600">{event.description}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900">{event.time}</div>
            {event.duration && <div className="text-xs text-gray-500">{event.duration}</div>}
            {event.start?.dateTime && event.end?.dateTime && (
              <div className="text-xs text-gray-500">
                {new Date(event.start.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} -{" "}
                {new Date(event.end.dateTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
            )}
          </div>
        </div>

        {/* Meeting Information for Online Mode */}
        {event.mode === "ONLINE" && (event.meetingUrl || event.meetingId || event.meetingPassword) && (
          <div className="mt-3 rounded-lg bg-blue-50 p-3">
            <h5 className="mb-2 text-sm font-medium text-blue-900">Meeting Information</h5>
            {event.meetingUrl && (
              <div className="mb-2">
                <span className="text-xs font-medium text-blue-700">Meeting URL:</span>
                <a
                  href={event.meetingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-1 text-xs text-blue-600 underline hover:text-blue-800"
                >
                  Join Meeting
                </a>
              </div>
            )}
            {event.meetingId && (
              <div className="mb-2">
                <span className="text-xs font-medium text-blue-700">Meeting ID:</span>
                <span className="ml-1 text-xs text-blue-600">{event.meetingId}</span>
              </div>
            )}
            {event.meetingPassword && (
              <div className="mb-2">
                <span className="text-xs font-medium text-blue-700">Password:</span>
                <span className="ml-1 text-xs text-blue-600">{event.meetingPassword}</span>
              </div>
            )}
          </div>
        )}

        {event.location && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-gray-50 p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
              <MapPin className="h-4 w-4 text-gray-600" />
            </div>
            <div>
              <span className="text-xs font-medium text-gray-700">Location</span>
              <p className="text-sm text-gray-900">{event.location}</p>
            </div>
          </div>
        )}
        {event.instructor && (
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <Users className="h-4 w-4" />
            {event.instructor}
          </div>
        )}
        {event.batchName && (
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
            <span className="text-xs font-medium text-gray-700">Batch:</span>
            <span className="text-xs text-gray-600">{event.batchName}</span>
          </div>
        )}
      </div>
    )
  );

  return (
    <div className="fixed right-0 top-0 h-screen w-96 transform overflow-y-auto bg-white shadow-lg transition-transform duration-300 ease-in-out">
      <div className="p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">{formattedDate}</h3>
            <p className="text-sm text-gray-500">
              {events.length} {events.length === 1 ? "event" : "events"}
            </p>
          </div>
          <button onClick={onClose} className="rounded-full p-2 transition-colors hover:bg-gray-100">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {events.length === 0 ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
              <Calendar className="h-8 w-8 text-gray-400" />
            </div>
            <h4 className="mb-1 font-medium text-gray-900">No Events</h4>
            <p className="text-sm text-gray-500">There are no events scheduled for this day.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event, index) => (
              <div key={`${event.id}-${index}`}>{renderEventDetails(event)}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
