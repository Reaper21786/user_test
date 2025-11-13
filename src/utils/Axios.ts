import { BaseQueryFn } from "@reduxjs/toolkit/query";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { toasts } from "./Toast";
import { env } from "./Validation/zodValidation";
import { decryptText, encryptText } from "./helper/index.helper";
import { ToastOption } from "./type/type";

axios.defaults.baseURL = env.VITE_REACT_APP_API_URL;
const { VITE_REACT_APP_ENCRYPTION_ENABLE } = env;

function handleError(error: any) {
  error?.data?.message && toasts.error(error.data.message);
  error?.response?.data?.message && toasts.error(error.response.data.message);
}

function handleSuccess(res: any) {
  if (res.status === 200 || res.status === 201) {
    res.message && toasts.success(res.message);
    res?.data?.message && toasts.success(res.data.message);
  }
  if (res.status === 403) {
    res.message && toasts.warn(res.message);
  }
}

axios.interceptors.request.use(
  async (config) => {
    config.headers["Authorization"] =
      `${localStorage.getItem("authorizationToken") ? `Bearer ${localStorage.getItem("authorizationToken")}` : ""}`;
    if (VITE_REACT_APP_ENCRYPTION_ENABLE === "true") {
      // if (config.url?.includes(APIURLS.UPLODE)) return config;
      // if (config.url?.includes(APIURLS.UPLODE_IMAGE)) return config;
      config.params = encryptText(config.params);
      config.data = encryptText(config.data);
    }
    return config;
  },
  (error) => {
    return error;
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  (response) => {
    if (VITE_REACT_APP_ENCRYPTION_ENABLE === "true") {
      // if (response?.config.url?.includes(APIURLS.UPLODE)) return response;
      // if (response?.config.url?.includes(APIURLS.UPLODE_IMAGE)) return response;
      response.data.data = decryptText(response.data.data);
    }
    return response;
  },
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.clear();
      window.location.replace("/login");
    }
    throw error;
  }
);

export const axiosBaseQuery =
  (): BaseQueryFn<
    {
      url: string;
      method: AxiosRequestConfig["method"];
      data?: AxiosRequestConfig["data"];
      params?: AxiosRequestConfig["params"];
      toast?: ToastOption;
      onUploadProgress?: (progress: number) => void;
    },
    any,
    AxiosError
  > =>
  async ({ url, method, data, params, toast, onUploadProgress }: any) => {
    try {
      const result = await axios({
        url,
        method,
        data,
        params,
        onUploadProgress: (progressEvent) => {
          if (onUploadProgress && progressEvent.total) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onUploadProgress(percentCompleted);
          }
        }
      });
      if (toast === "toastOn") {
        handleSuccess(result);
      }
      return {
        data: result.data,
        ...(result.status && {
          meta: { status: result.status, message: result.statusText }
        })
      };
    } catch (axiosError: any) {
      if (toast === "toastOn" || toast === "toastOnError") {
        handleError(axiosError);
      }
      return {
        error: axiosError.response?.data || axiosError.message,
        ...(axiosError.response?.status && {
          meta: {
            status: axiosError.response.status,
            message: axiosError.response.statusText
          }
        })
      };
    }
  };
