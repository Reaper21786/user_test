export interface Event {
  id?: string; // Optional for new events
  title: string;
  type?: string;
  time?: string;
  description?: string;
  duration?: string;
  location?: string;
  instructor?: string;
  subject?: string;
  start: {
    dateTime: string;
    timeZone?: string;
  };
  end: {
    dateTime: string;
    timeZone?: string;
  };
  attendees?: Array<{
    email: string;
    responseStatus?: string;
  }>;
  mode?: string;
  status?: string;
  batchName?: string;
  meetingUrl?: string;
  meetingId?: string;
  meetingPassword?: string;
}
