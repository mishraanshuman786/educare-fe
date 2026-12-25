import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

import { env } from "./env";
import { operationsTokenStore } from "@/lib/context/operations-token-store";

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const operationsApi = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach Operations access token.
operationsApi.interceptors.request.use((config) => {
  const token = operationsTokenStore.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Refresh Operations token once and retry failed requests.
let refreshPromise: Promise<string> | null = null;

operationsApi.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as RetryConfig | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url ?? "";

    const isAuthRequest =
      requestUrl.includes("/operations/auth/login") ||
      requestUrl.includes("/operations/auth/refresh") ||
      requestUrl.includes("/operations/auth/logout");

    if (originalRequest._retry || isAuthRequest) {
      operationsTokenStore.clear();

      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${env.apiUrl}/operations/auth/refresh`,
            {},
            {
              withCredentials: true,
            },
          )
          .then((response) => {
            const newToken: string =
              response.data.data.accessToken;

            operationsTokenStore.set(newToken);

            return newToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return operationsApi(originalRequest);
    } catch (refreshError) {
      operationsTokenStore.clear();

      if (typeof window !== "undefined") {
        window.location.href = "/operations/login";
      }

      return Promise.reject(refreshError);
    }
  },
);