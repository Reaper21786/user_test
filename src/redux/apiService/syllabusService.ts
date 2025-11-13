import APIURLS from "@/utils/ApiPaths";
import { axiosBaseQuery } from "@/utils/Axios";
import { createApi } from "@reduxjs/toolkit/query/react";

export interface Topic {
  id: string;
  title: string;
  description: string;
  difficultyLevel: "EASY" | "MEDIUM" | "HARD";
  progress: number;
  aiRecommended: boolean;
  badges: string[];

  // Content Material
  duration: number;
  spentDuration?: number;
  requiredDuration?: number;
  fileMimeType:
    | "image/jpeg"
    | "application/pdf"
    | "video/mp4"
    | "image/png"
    | "application/msword"
    | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    | "application/vnd.ms-excel"
    | "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    | "application/vnd.ms-powerpoint"
    | "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    | "application/vnd.ms-powerpoint";
  filePath: string;
  thumbnail: string;
}

export interface Subject {
  subjectId: string;
  name: string;
  hasMore: boolean;
  topics: Topic[];
  duration: number;
  subjectTimeRequired: number;
  subjectTimeSpent: number;
}

export interface SubjectsResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    count: number;
    rows: Subject[];
  };
}

export interface TopicsResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    count: number;
    rows: Topic[];
  };
}

export interface SubjectResponse {
  status: number;
  error: boolean;
  message: string;
  data: Subject;
}

export interface Subtopic {
  id: string;
  duration: number;
  totalContentMaterial: number;
  totalReadMaterial: number;
  percentage: string;
  subTopic: {
    id: string;
    name: string;
    description: string;
  };
}

export interface SubtopicsResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    count: number;
    rows: Subtopic[];
  };
}

export interface SubtopicContentResponse {
  status: number;
  error: boolean;
  message: string;
  data: {
    count: number;
    rows: Topic[];
  };
}

export interface SaveReadingContentRequest {
  contentId: string;
  syllabusContentMaterialId: string;
  partlyComplete: boolean;
}

export interface SaveReadingContentResponse {
  status: number;
  error: boolean;
  message: string;
  data?: any;
}

export const syllabusApi = createApi({
  reducerPath: "syllabusApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Subjects", "Topics", "Subject"],
  endpoints: (builder) => ({
    getSubjects: builder.query<SubjectsResponse, { page: number; limit: number }>({
      query: ({ page, limit }) => ({
        url: `${APIURLS.SYLLABUS_NEW}`,
        method: "GET",
        params: { page, limit }
      }),
      providesTags: ["Subjects"],
      keepUnusedDataFor: 0
    }),
    getSubjectById: builder.query<SubjectResponse, string>({
      query: (subjectId) => ({
        url: `${APIURLS.SUBJECTS}/${subjectId}`,
        method: "GET"
      }),
      providesTags: (result, error, subjectId) => [{ type: "Subject", id: subjectId }]
    }),
    getTopicsBySubjectId: builder.query<TopicsResponse, { subjectId: string; page: number; limit: number; search?: string }>({
      query: ({ subjectId, page, limit, search }) => ({
        url: `${APIURLS.TOPICS_BY_SUBJECT.replace(":subjectId", subjectId)}`,
        method: "GET",
        params: { page, limit, search }
      }),
      providesTags: (result, error, { subjectId }) => [{ type: "Topics", id: subjectId }],
      transformResponse: (response: any) => {
        return response.data;
      }
    }),
    getSubtopicsByTopicId: builder.query<SubtopicsResponse, { topicId: string; page: number; limit: number }>({
      query: ({ topicId, page, limit }) => ({
        url: `${APIURLS.TOPIC_WISE_SUB_TOPICS}`,
        method: "GET",
        params: { topicId, page, limit }
      }),
      providesTags: (result, error, { topicId }) => [{ type: "Topics", id: topicId }],
      transformResponse: (response: any) => {
        return response;
      }
    }),
    getSubtopicContentBySubtopicId: builder.query<SubtopicContentResponse, { contentId: string; page: number; limit: number }>({
      query: ({ contentId, page, limit }) => ({
        url: `${APIURLS.SUBTOPIC_CONTENT}`,
        params: { contentId, page, limit },
        method: "GET"
      }),
      providesTags: (result, error, { contentId }) => [{ type: "Topics", id: contentId }]
    }),
    getSyllabusChapters: builder.query<SubtopicContentResponse, { syllabusContentMaterialId: string; page: number; limit: number }>({
      query: ({ syllabusContentMaterialId, page, limit }) => ({
        url: `${APIURLS.SYLLABUS_BY_CHAPTER}`,
        params: { syllabusContentMaterialId, page, limit },
        method: "GET"
      }),
      keepUnusedDataFor: 0,
      providesTags: (result, error, { syllabusContentMaterialId }) => [{ type: "Topics", id: syllabusContentMaterialId }],
      transformResponse: (response: any) => {
        return response;
      }
    }),
    saveReadingContent: builder.mutation<SaveReadingContentResponse, SaveReadingContentRequest>({
      query: (data) => ({
        url: `${APIURLS.SYLLABUS_NEW_SAVE_READING_CONTENT}`,
        method: "POST",
        data
      }),
      invalidatesTags: ["Topics"]
    })
  })
});

export const {
  useGetSubjectsQuery,
  useGetTopicsBySubjectIdQuery,
  useGetSubjectByIdQuery,
  useGetSubtopicsByTopicIdQuery,
  useGetSubtopicContentBySubtopicIdQuery,
  useGetSyllabusChaptersQuery,
  useSaveReadingContentMutation
} = syllabusApi;
