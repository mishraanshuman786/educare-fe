import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

import { env } from "./env";
import { tokenStore } from "@/lib/context/token-store";

type RetryConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

export const api = axios.create({
  baseURL: env.apiUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach access token to outgoing requests.
api.interceptors.request.use((config) => {
  const token = tokenStore.get();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Refresh once and retry requests that fail with 401.
let refreshPromise: Promise<string> | null = null;

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as RetryConfig | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const requestUrl = originalRequest.url ?? "";

    const isAuthRequest =
      requestUrl.includes("/admin/auth/login") ||
      requestUrl.includes("/admin/auth/refresh") ||
      requestUrl.includes("/admin/auth/logout");

    if (originalRequest._retry || isAuthRequest) {
      tokenStore.clear();
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = axios
          .post(
            `${env.apiUrl}/admin/auth/refresh`,
            {},
            { withCredentials: true },
          )
          .then((response) => {
            const newToken: string =
              response.data.data.accessToken;

            tokenStore.set(newToken);

            return newToken;
          })
          .finally(() => {
            refreshPromise = null;
          });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return api(originalRequest);
    } catch (refreshError) {
      tokenStore.clear();

      if (typeof window !== "undefined") {
        window.location.href = "/dashboard/login";
      }

      return Promise.reject(refreshError);
    }
  },
);