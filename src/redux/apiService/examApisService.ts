import { createApi } from "@reduxjs/toolkit/query/react";
import APIURLS from "../../utils/ApiPaths";
import { axiosBaseQuery } from "../../utils/Axios";

type ExamAnalysisResponse = {
  userLiveExam: {
    perpection: any;
    aiAnalytics: any;
    completedOn: string | null;
    endTime: string;
    id: string;
    attemptedQuestions: number;
    correctAnswers: number;
    liveExam: {
      id: string;
      name: string;
      description: string;
      examType: string;
      examDate: string;
      examTime: string;
      startTime: string;
      examDuration: string;
      totalMarks: string;
      percentage: string;
      totalQuestions: string;
      endTime: string;
    };
    percentage: string;
    result: string;
    score: string;
    speed: number;
    startTime: string;
    testResult: string | null;
    testpressAttemptState: string;
    options: any;
  };
  userExamResponses: {
    count: number;
    rows: [
      {
        id: string;
        questionsId: string | null;
        descriptiveQuestionId: string;
        duration: number;
        expectedDuration: number;
        answer: string;
        isCorrect: boolean;
        confidenceLevel: string;
        examSectionsId: string | null;
        analytics: any;
        liveMcqQuestion: {
          question: string;
          url: string;
          difficult_level: string;
          options: any;
          correct_option: string;
        };
        liveDescriptiveQuestion: {
          question: string;
          url: string;
          difficult_level: string;
          options: any;
          correct_option: string;
        };
      }
    ];
  };
};
export const examApisService = createApi({
  reducerPath: "examApis",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Exam"],
  refetchOnReconnect: true,

  endpoints: (build) => ({
    examQuestionGet: build.query({
      query: () => ({
        method: "GET",
        url: `${APIURLS.EXAM_QUESTION_GET}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        const questionsApiResponse = res?.data?.sections;
        const updatedQuestionsApiResponse: any[] = [];
        questionsApiResponse?.forEach((section: any) => {
          const updatedSection = section.questions.map((question: any) => ({
            ...question,
            text: question.question,
            sectionId: section.sectionId,
            section: section.sectionName
          }));
          updatedQuestionsApiResponse.push(...updatedSection);
        });
        return {
          questions: updatedQuestionsApiResponse,
          duration: res?.data?.duration,
          total_marks: res?.data?.total_marks,
          paperId: res?.data?.paperId
        };
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examSubmit: build.mutation({
      query: (data) => ({
        method: "POST",
        url: `${APIURLS.EXAM_SUBMIT}`,
        data: data,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examSubjectApi: build.query({
      query: () => ({
        method: "GET",
        url: `${APIURLS.EXAM_SUBJECT_API}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data as {
          createdAt: string;
          description: string;
          id: string;
          name: string;
          sectionId: string;
          status: string;
          updatedAt: string;
        }[];
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examTopicApi: build.mutation({
      query: ({ subjectId }) => ({
        method: "GET",
        url: `${APIURLS.EXAM_TOPIC_API}`,
        params: { subjectId },
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data as {
          createdAt: string;
          description: string;
          id: string;
          name: string;
          sectionId: string;
        }[];
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examQuestionGenerationApi: build.mutation({
      query: ({
        subjectId,
        topicId,
        noOfQuestions,
        difficultyLevel,
        examType
      }: {
        subjectId: string;
        topicId: string;
        noOfQuestions: number;
        difficultyLevel: "EASY" | "MEDIUM" | "HARD";
        examType: "MCQ" | "DESCRIPTIVE";
      }) => ({
        method: "POST",
        url: `${APIURLS.EXAM_QUESTION_GENERATION_API}`,
        data: { subjectId, topicId, noOfQuestions, difficultyLevel, examType }
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examLiveQuestionGenerationApi: build.query({
      query: ({ limit, page, search, status }: { limit: number; page: number; search: string; status: string }) => ({
        method: "GET",
        url: `${APIURLS.LIVE_EXAM_GET}/${page}/${limit}`,
        params: { search, status },
        toast: "toastOnError"
      }),
      providesTags: ["Exam"],
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    applyForExam: build.mutation({
      query: ({ examId }: { examId: string }) => ({
        method: "POST",
        url: `${APIURLS.LIVE_EXAM_APPLY}`,
        data: { examId },
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examAnalysis: build.query({
      query: ({ examId, page, limit }: { examId: string; page: number; limit: number }) => ({
        method: "GET",
        url: `${APIURLS.EXAM_ANALYSIS}/${examId}/${page}/${limit}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        const examData = res?.data as ExamAnalysisResponse;
        return examData;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    getTestpressExamUrl: build.mutation({
      query: ({ examId }: { examId: string }) => ({
        method: "GET",
        url: `${APIURLS.TESTPRESS_EXAM_URL}/${examId}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),

    // Live Exam
    liveExamGetQuestions: build.query({
      query: ({ examId, page, limit }: { examId: string; page: number; limit: number }) => ({
        method: "GET",
        url: `${APIURLS.LIVE_EXAM_GET_QUESTIONS}/${examId}`,
        params: { page, limit },
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    liveExamSubmit: build.mutation({
      query: (data) => ({
        method: "POST",
        url: `${APIURLS.LIVE_EXAM_SUBMIT}`,
        data: data,
        toast: "toastOnError"
      }),
      invalidatesTags: ["Exam"],
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    examGraphs: build.mutation({
      query: ({ examId, liveExamId, filter }: { examId: string; liveExamId?: string; filter?: string }) => ({
        method: "GET",
        url: `${APIURLS.EXAM_GRAPHS}`,
        params: { examId, liveExamId, filter },
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    })
  })
});

export const {
  useExamQuestionGetQuery,
  useExamSubmitMutation,
  useExamSubjectApiQuery,
  useExamTopicApiMutation,
  useExamQuestionGenerationApiMutation,
  useExamLiveQuestionGenerationApiQuery,
  useLazyExamLiveQuestionGenerationApiQuery,
  useApplyForExamMutation,
  useExamAnalysisQuery,
  useGetTestpressExamUrlMutation,
  useLiveExamGetQuestionsQuery,
  useLiveExamSubmitMutation,
  useExamGraphsMutation
} = examApisService;
