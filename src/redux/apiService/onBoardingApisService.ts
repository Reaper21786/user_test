import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../../utils/Axios";
import APIURLS from "../../utils/ApiPaths";
import { resendOtpType } from "../../utils/type/type";

export const onBoardingApisService = createApi({
  reducerPath: "onBoardingApis",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Login"],
  refetchOnReconnect: true,

  endpoints: (build) => ({
    loginApiPost: build.query({
      query: ({ email, password }: { email: string; password: string }) => ({
        method: "POST",
        url: `${APIURLS.LOGIN}`,
        data: {
          email,
          password
        },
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
    signupApiPost: build.query({
      query: ({ name, email, password }: any) => ({
        method: "POST",
        url: `${APIURLS.SIGNUP}`,
        data: {
          name,
          email,
          password
        },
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
    otpVerifyApi: build.query({
      query: ({ type, email, otp }: { type: resendOtpType; email: string; otp: string }) => ({
        method: "POST",
        url: `${APIURLS.OTPVERIFY}`,
        data: {
          type,
          email,
          otp
        },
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
    resendOtpApi: build.query({
      query: ({ type, email }: { type: resendOtpType; email: string }) => ({
        method: "POST",
        url: `${APIURLS.OTPRESEND}`,
        data: {
          type,
          email
        },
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
    forgetPasswordApi: build.query({
      query: ({ email }: { email: string }) => ({
        method: "POST",
        url: `${APIURLS.FORGOTPASSWORD}`,
        data: {
          email
        },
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
    setPasswordApi: build.query({
      query: ({ email, newPassword }: { email: string; newPassword: string }) => ({
        method: "POST",
        url: `${APIURLS.SET_PASSWORD}`,
        data: {
          email,
          newPassword
        },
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
    targetExamApi: build.query({
      query: () => ({
        method: "Get",
        url: `${APIURLS.TARGETEXAM}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        const data = res?.data;
        data?.map((item: any) => {
          item.value = item.id;
          item.label = item.name;
          delete item.id;
          delete item.name;
        });
        return [{ value: "", label: "Select Exam", disabled: true }, ...data];
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    stateExamApi: build.query({
      query: () => ({
        method: "Get",
        url: `${APIURLS.STATE_EXAM}`,
        toast: "toastOnError"
      }),
      transformResponse: (res) => {
        let data = res?.data;
        data?.map((item: any) => {
          item.value = item.id;
          item.label = item.name;
          delete item.id;
          delete item.name;
        });
        data = [{ value: "", label: "Select State", disabled: true }, ...data];
        return data;
      },
      transformErrorResponse: (error) => {
        const data = error?.response?.data;
        return data;
      }
    }),
    logoutApi: build.mutation({
      query: () => ({
        method: "POST",
        url: `${APIURLS.LOGOUT}`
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

export const {
  useLazyLoginApiPostQuery,
  useLazySignupApiPostQuery,
  useLazyOtpVerifyApiQuery,
  useLazyForgetPasswordApiQuery,
  useLazySetPasswordApiQuery,
  useLazyResendOtpApiQuery,
  useTargetExamApiQuery,
  useStateExamApiQuery,
  useLogoutApiMutation
} = onBoardingApisService;
