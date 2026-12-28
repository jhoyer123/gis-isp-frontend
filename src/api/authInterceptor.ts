import { isAxiosError, type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { axiosClient } from "./axiosClient";
import { refreshSession } from "@/features/auth/auth.service";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const SESSION_REFRESH_EXCLUDED_ROUTES = [
  "/auth/refresh",
  "/auth/login",
  "/auth/logout",
  "/auth/two-factor/verify",
  "/auth/csrf",
  //"/passwords/change",
  "/recovery/code",
  "/recovery/confirm",
  "/recovery/verify",
  "/recovery/reset",
  "/recovery/confirm-print",
  "/account/email-change/confirm",
  "/auth/password-reset/request",
  "/auth/password-reset/confirm",
];

let isRefreshingSession = false;
let failedRequestQueue: {
  resolve: () => void;
  reject: (error: unknown) => void;
}[] = [];

const processRequestQueue = (error?: unknown) => {
  failedRequestQueue.forEach(({ resolve, reject }) =>
    error ? reject(error) : resolve(),
  );
  failedRequestQueue = [];
};

export const configureAuthInterceptor = (
  onAuthFailure: () => void,
) => {
  axiosClient.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const original = error.config as RetryConfig | undefined;

      if (
        !original ||
        error.response?.status !== 401 ||
        original._retry ||
        SESSION_REFRESH_EXCLUDED_ROUTES.some((route) => original.url?.includes(route))
      ) {
        return Promise.reject(error);
      }

      original._retry = true;
      if (isRefreshingSession) {
        return new Promise<void>((resolve, reject) => {
          failedRequestQueue.push({ resolve, reject });
        }).then(() => axiosClient(original));
      }

      isRefreshingSession = true;

      try {
        await refreshSession();
        processRequestQueue();
        return axiosClient(original);
      } catch (refreshError) {
        processRequestQueue(refreshError);
        if (isAxiosError(refreshError) && refreshError.response?.status === 401) {
          onAuthFailure();
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshingSession = false;
      }
    },
  );
};
