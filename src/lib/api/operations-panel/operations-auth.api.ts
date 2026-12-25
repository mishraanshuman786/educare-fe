import { operationsApi } from "@/config/operations-axios";

import type { ApiResponse } from "@/types/api.types";



import type { OperationsLoginInput, OperationsLoginResponse, OperationsRefreshResponse, OperationsUser } from "@/features/operations-panel/operations-auth/types/operations-auth.types";

export const operationsAuthApi = {
  async login(data: OperationsLoginInput) {
    const response = await operationsApi.post<
      ApiResponse<OperationsLoginResponse>
    >("/operations/auth/login", data);

    return response.data.data;
  },

  async refresh() {
    const response = await operationsApi.post<
      ApiResponse<OperationsRefreshResponse>
    >("/operations/auth/refresh");

    return response.data.data;
  },

  async logout() {
    const response = await operationsApi.post<ApiResponse<null>>(
      "/operations/auth/logout",
    );

    return response.data;
  },

  async getMe() {
    const response = await operationsApi.get<
      ApiResponse<OperationsUser>
    >("/operations/auth/me");

    return response.data.data;
  },
};