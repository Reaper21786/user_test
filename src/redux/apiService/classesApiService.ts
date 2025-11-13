import { createApi } from "@reduxjs/toolkit/query/react";
import APIURLS from "../../utils/ApiPaths";
import { axiosBaseQuery } from "../../utils/Axios";

export enum ScheduleType {
  TODAY = 'TODAY',
  TOMORROW = 'TOMORROW',
  YESTERDAY = 'YESTERDAY'
}

export interface ClassesApiParams {
  page: number;
  limit: number;
  userId?: string;
  subjectId?: string;
  schedule?: ScheduleType;
  search?: string;
}

export interface MarkAttendanceParams {
  classId: string;
}

export interface MarkAttendanceResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    success: boolean;
    attendanceMarked: boolean;
  };
}

// API response interfaces
export interface ClassTopic {
  id: string;
  topicId: string;
  topic: {
    id: string;
    name: string;
    description: string;
  };
}

export interface ClassSubTopic {
  id: string;
  subTopicId: string;
  subTopic: {
    id: string;
    name: string;
    description: string;
  };
}

export interface UserAttendance {
  id: string;
  attendanceStatus: "PRESENT" | "ABSENT" | "LATE";
  markedAt: string;
}

export interface BatchSubject {
  id: string;
  batchId: string;
  subjectId: string;
  facultyType: "MAIN" | "BACKUP";
  subject: {
    id: string;
    name: string;
    description: string;
  };
  faculty: {
    id: string;
    name: string;
    email: string;
  };
}

export interface ClassBatch {
  id: string;
  name: string;
  code: string;
  userBatches: {
    id: string;
    batchId: string;
  }[];
  batchSubjects: BatchSubject[];
}

export interface ClassSubject {
  id: string;
  name: string;
  description: string;
}

export interface ClassFaculty {
  id: string;
  name: string;
  email: string;
}

export interface ClassApiResponse {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  type: string;
  mode: "ONLINE" | "OFFLINE";
  meetingUrl: string | null;
  meetingId: string | null;
  meetingPassword: string | null;
  recordingUrl: string | null;
  status: string;
  cancellationReason: string | null;
  isBackupFacultyEnabled: boolean;
  classBatch: ClassBatch;
  classTopics: ClassTopic[];
  classSubTopics: ClassSubTopic[];
  userAttendance: UserAttendance[];
}

// API response
export interface ClassesApiResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    classesThisWeek: number;
    upcomingClasses: number;
    count: number;
    rows: ClassApiResponse[];
  };
}

export const classesApiService = createApi({
  reducerPath: "classesApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Classes"],
  refetchOnReconnect: true,

  endpoints: (build) => ({
    getClasses: build.query<ClassesApiResponse, ClassesApiParams>({
      query: ({ page, limit, userId, subjectId, schedule, search }) => ({
        method: "GET",
        url: APIURLS.CLASSES.replace(':page', page.toString()).replace(':limit', limit.toString()),
        params: {
          // userId,
          subjectId,
          schedule,
          search
        },
        toast: "toastOnError"
      }),
      providesTags: ["Classes"],
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),

    markAttendance: build.mutation<MarkAttendanceResponse, MarkAttendanceParams>({
      query: ({ classId }) => ({
        method: "POST",
        url: APIURLS.MARK_ATTENDANCE,
        data: { classId },
        toast: "toastOnError"
      }),
      invalidatesTags: ["Classes"],
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
  })
});

export const {
  useGetClassesQuery,
  useMarkAttendanceMutation,
} = classesApiService; 