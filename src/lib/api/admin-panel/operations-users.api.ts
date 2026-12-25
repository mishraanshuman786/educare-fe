
import { api } from "@/config/axios";
import type { ApiResponse } from "@/types/api.types";

import type { OperationsUser, OperationsUsersListResponse, CreateOperationsUserInput, UpdateOperationsUserInput,UpdateOperationsUserStatusInput, UpdateOperationsUserPasswordInput } from "@/features/admin-panel/operations-users/types/operations-user.types";

export const operationsUsersApi = {
  async getAll(params: {
    page?: number;
    limit?: number;
    search?: string;
  }) {
    const response = await api.get<
      ApiResponse<OperationsUsersListResponse>
    >("/admin/operations-users", { params });

    return response.data.data;
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<OperationsUser>>(
      `/admin/operations-users/${id}`,
    );

    return response.data.data;
  },

  async create(data: CreateOperationsUserInput) {
    const response = await api.post<ApiResponse<OperationsUser>>(
      "/admin/operations-users",
      data,
    );

    return response.data.data;
  },

  async update(id: string, data: UpdateOperationsUserInput) {
    const response = await api.patch<ApiResponse<OperationsUser>>(
      `/admin/operations-users/${id}`,
      data,
    );

    return response.data.data;
  },

  async updateStatus(
    id: string,
    data: UpdateOperationsUserStatusInput,
  ) {
    const response = await api.patch<ApiResponse<OperationsUser>>(
      `/admin/operations-users/${id}/status`,
      data,
    );

    return response.data.data;
  },

  async updatePassword(
    id: string,
    data: UpdateOperationsUserPasswordInput,
  ) {
    const response = await api.patch<ApiResponse<null>>(
      `/admin/operations-users/${id}/password`,
      data,
    );

    return response.data;
  },
};
