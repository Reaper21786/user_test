import { createApi } from "@reduxjs/toolkit/query/react";
import APIURLS from "../../utils/ApiPaths";
import { axiosBaseQuery } from "../../utils/Axios";

export const userProfileApisService = createApi({
  reducerPath: "userProfileApis",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Profile"],
  refetchOnReconnect: true,

  endpoints: (build) => ({
    userProfileSubmit: build.query({
      query: ({
        data
      }: {
        data: {
          dob: string;
          gender: string;
          birthPlace: string;
          streetAddress: string;
          city: string;
          stateId: string;
          postalCode: string;
          country: "india" | "India" | string;
          targetExamId: string;
          examYear: string;
          hasAttempts: "yes" | "no" | string;
          previousAttempts: { exam: string; year: string }[];
        };
      }) => ({
        method: "POST",
        url: `${APIURLS.PROFILE}`,
        data,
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
    profileGet: build.query({
      query: () => ({
        method: "GET",
        url: `${APIURLS.PROFILE_GET}`,
        toast: "toastOnError"
      }),
      keepUnusedDataFor: 10,
      transformResponse: (res) => {
        if (res && res.data) {
          const data = { ...res.data, ...res.data.user };
          delete data.user;
          return data;
        }
        return {};
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    batches: build.query({
      query: ({ page, limit }: { page: number; limit: number }) => ({
        method: "GET",
        url: `${APIURLS.USER_BATCHES}/${page}/${limit}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        return res;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    })
  })
});

export const { useLazyUserProfileSubmitQuery, useProfileGetQuery, useBatchesQuery } = userProfileApisService;
