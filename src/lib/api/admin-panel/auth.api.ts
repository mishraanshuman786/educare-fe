import { api } from "@/config/axios";

import type { ApiResponse } from "@/types/api.types";



import type { AdminLoginInput, AdminLoginResponse, AdminRefreshResponse, AdminUser } from "@/features/admin-panel/auth/types/auth.types";

export const authApi = {
  async login(data: AdminLoginInput) {
    const response = await api.post<
      ApiResponse<AdminLoginResponse>
    >("/admin/auth/login", data);

    return response.data.data;
  },

  async refresh() {
    const response = await api.post<
      ApiResponse<AdminRefreshResponse>
    >("/admin/auth/refresh");

    return response.data.data;
  },

  async logout() {
    const response = await api.post<ApiResponse<null>>(
      "/admin/auth/logout",
    );

    return response.data;
  },

  async getMe() {
    const response = await api.get<ApiResponse<AdminUser>>(
      "/admin/auth/me",
    );

    return response.data.data;
  },
};