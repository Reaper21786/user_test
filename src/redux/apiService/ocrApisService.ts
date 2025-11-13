import { createApi } from "@reduxjs/toolkit/query/react";
import APIURLS from "../../utils/ApiPaths";
import { axiosBaseQuery } from "../../utils/Axios";

export const ocrApisService = createApi({
  reducerPath: "ocrApis",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["OCR"],
  refetchOnReconnect: true,

  endpoints: (build) => ({
    ocrExamPaper: build.query({
      query: ({ page = 1, limit = 20, search = "", filter = "DESCRIPTIVE" }) => ({
        method: "POST",
        url: `${APIURLS.OCR_EXAM_PAPER}/${page}/${limit}`,
        data: {
          search,
          filter
        },
        toast: "toastOnError"
      }),
      providesTags: ["OCR"],
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    ocrExamPaperUpload: build.mutation({
      query: (data) => ({
        method: "POST",
        url: APIURLS.OCR_EXAM_PAPER_UPLOAD,
        data,
        toast: "toastOn",
        onUploadProgress: (progress: number) => {
          // progress will be a number between 0 and 100
          return progress;
        }
      }),
      transformResponse: (res) => {
        return res?.data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      },
      invalidatesTags: ["OCR"]
    })
  })
});

export const { useOcrExamPaperQuery, useOcrExamPaperUploadMutation } = ocrApisService;
