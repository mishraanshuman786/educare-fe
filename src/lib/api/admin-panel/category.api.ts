
import { api } from "@/config/axios";
import type { ApiResponse } from "@/types/api.types";

import type {
  Category,
  CategoryListParams,
  CategoryListResponse,
  CreateCategoryInput,
  UpdateCategoryInput,
  UpdateCategoryStatusInput,
} from "@/features/admin-panel/categories/types/category.types";

const BASE_URL = "/admin/masters/categories";

export const categoryApi = {
  async list(params?: CategoryListParams) {
    const response = await api.get<ApiResponse<CategoryListResponse>>(
      BASE_URL,
      { params },
    );

    return response.data.data;
  },

  async getById(id: string) {
    const response = await api.get<ApiResponse<Category>>(
      `${BASE_URL}/${id}`,
    );

    return response.data.data;
  },

  async create(data: CreateCategoryInput) {
    const response = await api.post<ApiResponse<Category>>(
      BASE_URL,
      data,
    );

    return response.data.data;
  },

  async update(id: string, data: UpdateCategoryInput) {
    const response = await api.patch<ApiResponse<Category>>(
      `${BASE_URL}/${id}`,
      data,
    );

    return response.data.data;
  },

  async updateStatus(id: string, data: UpdateCategoryStatusInput) {
    const response = await api.patch<ApiResponse<Category>>(
      `${BASE_URL}/${id}/status`,
      data,
    );

    return response.data.data;
  },
};
