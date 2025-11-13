import { createApi } from "@reduxjs/toolkit/query/react";
import APIURLS from "../../utils/ApiPaths";
import { axiosBaseQuery } from "../../utils/Axios";

type StudentAnalyticsResponse = {
    user_id: string;
    student_name: string;
    email: string;
    mobile_number: string;
    student_status: string;
    gender: string;
    exam_year: string;
    student_city: string;
    student_state: string;
    target_exam_name: string;
    batch_id: string;
    batch_name: string;
    batch_code: string;
    batch_timing: string;
    batch_capacity: number;
    batch_fees: number;
    branch_id: string;
    branch_name: string;
    branch_code: string;
    branch_city: string;
    branch_capacity: number;
    institute_id: string;
    institute_name: string;
    institute_code: string;
    established_year: string;
    institute_type: string;
    vendor_id: string;
    vendor_name: string;
    vendor_email: string;
    vendor_role: string;
    avg_percentage: string;
    total_exams: number;
    total_correct_answers: string;
    total_attempted_questions: string;
    accuracy_percentage: string;
    best_percentage: string;
    worst_percentage: string;
    performance_category: string;
    improvement_trend: string;
    batch_rank: number;
    batch_percentile: string;
    top_10_cutoff: string;
    in_top_10_percent: string;
    strongest_subject: string;
    weakest_subject: string;
};

// API Response Types for new endpoints
type SubjectPerformanceResponse = {
    subject_id: string;
    subject_name: string;
    subject_description: string;
    total_exam_attempts: number;
    unique_exams_taken: number;
    avg_accuracy_percentage: string;
    avg_score: string;
    best_accuracy: string;
    worst_accuracy: string;
    best_score: string;
    worst_score: string;
    avg_questions_attempted: string;
    avg_correct_answers: string;
    total_questions_attempted: string;
    total_correct_answers: string;
    total_incorrect_answers: string;
    total_unanswered_questions: string;
    avg_incorrect_answers: string;
    avg_unanswered_questions: string;
    avg_total_questions_per_exam: string;
    sum_total_questions_all_exams: string;
    overall_accuracy_ratio: string;
    attempt_completion_ratio: string;
    avg_time_taken_minutes: number;
    avg_exam_duration_minutes: string;
    passed_attempts: string;
    failed_attempts: string;
    pass_rate_percentage: string;
    last_exam_date: string | null;
    days_since_last_exam: number | null;
    last_3_attempts_avg: string;
    performance_category: string;
    performance_trend: string;
};

type DurationVsMarksResponse = {
    exam_attempt_id: string;
    exam_name: string;
    subject_name: string;
    duration_seconds: number;
    duration_minutes: number;
    marks_obtained: string;
    accuracy_percentage: string;
    test_date: string | null;
    max_marks: number;
    allocated_time_minutes: number;
    completion_speed: string;
    time_utilization_percent: number;
};

type TopicDetailsResponse = {
    subject_name: string;
    topic_name: string;
    attempts: number;
    avg_score: string;
    accuracy_percent: string;
    last_attempt_date: string | null;
    total_correct: string;
    total_questions: string;
    avg_time_spent: string;
    best_score: string;
    worst_score: string;
    performance_category: string;
};

type AccuracyHeatmapResponse = {
    subject_name: string;
    accuracy_percent: string;
    attempts: number;
    avg_score: string;
    performance_level: string;
    intensity_level: number;
};

type LiveExamPerformanceResponse = {
    id: string;
    user_id: string;
    live_exam_id: string;
    exam_id: string;
    percentage: string;
    time_taken: number;
    testpress_attempt_state: string;
    completed_on: string | null;
    created_at: string;
    updated_at: string;
    exam_title: string;
    exam_duration: number;
    subject_name: string;
    batch_id: string;
    branch_id: string;
    vendor_id: string;
    user_name: string;
    user_email: string;
    batch_name: string;
    branch_name: string;
};

export const analyticsApisService = createApi({
    reducerPath: "analyticsApis",
    baseQuery: axiosBaseQuery(),
    tagTypes: ["Analytics"],
    refetchOnReconnect: true,

    endpoints: (build) => ({
        getStudentAnalytics: build.query({
            query: () => ({
                method: "GET",
                url: `${APIURLS.STUDENT_ANALYTICS}`,
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                return res?.data as StudentAnalyticsResponse;
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getExamAnalytics: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_ANALYTICS}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                return res?.data as StudentAnalyticsResponse;
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentPerformance: build.query({
            query: ({ liveExamId }: { liveExamId?: string } = {}) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_PERFORMANCE}`,
                params: liveExamId ? { liveExamId } : {},
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                return res?.data;
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentPerformanceLineChart: build.query({
            query: ({ liveExamId, p_period_type, p_days_back }: {
                liveExamId?: string;
                p_period_type?: string;
                p_days_back?: number;
            } = {}) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_PERFORMANCE_LINE_CHART}`,
                params: {
                    ...(liveExamId && { liveExamId }),
                    ...(p_period_type && { p_period_type }),
                    ...(p_days_back && { p_days_back })
                },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                return res?.data;
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentSubjectPerformance: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_SUBJECT_PERFORMANCE}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Transform object response to array
                const data = res?.data;
                if (data && typeof data === 'object') {
                    return Object.values(data) as SubjectPerformanceResponse[];
                }
                return [];
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentTestDurationVsMarks: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_TEST_DURATION_VS_MARKS}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Transform object response to array
                const data = res?.data;
                if (data && typeof data === 'object') {
                    return Object.values(data) as DurationVsMarksResponse[];
                }
                return [];
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentTopicDetails: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_TOPIC_DETAILS}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Transform object response to array
                const data = res?.data;
                if (data && typeof data === 'object') {
                    return Object.values(data) as TopicDetailsResponse[];
                }
                return [];
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentStrongWeakTopics: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_STRONG_WEAK_TOPICS}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Since this endpoint might not exist, we'll try to parse or return empty structure
                const data = res?.data;
                if (data) {
                    // If data exists, try to structure it
                    if (Array.isArray(data)) {
                        return { strong_topics: [], weak_topics: data };
                    } else if (typeof data === 'object') {
                        return {
                            strong_topics: Object.values(data).filter((item: any) => item.performance_category === 'Strong'),
                            weak_topics: Object.values(data).filter((item: any) => item.performance_category === 'Weak')
                        };
                    }
                }
                return { strong_topics: [], weak_topics: [] };
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentAccuracyHeatmap: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_ACCURACY_HEATMAP}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Transform object response to array
                const data = res?.data;
                if (data && typeof data === 'object') {
                    return Object.values(data) as AccuracyHeatmapResponse[];
                }
                return [];
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        }),
        getStudentLiveExamPerformance: build.query({
            query: ({ liveExamId }: { liveExamId: string }) => ({
                method: "GET",
                url: `${APIURLS.STUDENT_LIVE_EXAM_PERFORMANCE}`,
                params: { liveExamId },
                toast: "toastOnError"
            }),
            providesTags: ["Analytics"],
            transformResponse: (res) => {
                // Transform object response to array
                const data = res?.data;
                if (data && typeof data === 'object') {
                    return Object.values(data) as LiveExamPerformanceResponse[];
                }
                return [];
            },
            transformErrorResponse: (error) => {
                const data = error?.response?.data;
                return data;
            }
        })
    })
});

export const {
    useGetStudentAnalyticsQuery,
    useLazyGetStudentAnalyticsQuery,
    useGetExamAnalyticsQuery,
    useLazyGetExamAnalyticsQuery,
    useGetStudentPerformanceQuery,
    useLazyGetStudentPerformanceQuery,
    useGetStudentPerformanceLineChartQuery,
    useLazyGetStudentPerformanceLineChartQuery,
    useGetStudentSubjectPerformanceQuery,
    useLazyGetStudentSubjectPerformanceQuery,
    useGetStudentTestDurationVsMarksQuery,
    useLazyGetStudentTestDurationVsMarksQuery,
    useGetStudentTopicDetailsQuery,
    useLazyGetStudentTopicDetailsQuery,
    useGetStudentStrongWeakTopicsQuery,
    useLazyGetStudentStrongWeakTopicsQuery,
    useGetStudentAccuracyHeatmapQuery,
    useLazyGetStudentAccuracyHeatmapQuery,
    useGetStudentLiveExamPerformanceQuery,
    useLazyGetStudentLiveExamPerformanceQuery
} = analyticsApisService; 