
import { api } from "@/config/axios";

import type {
  Course,
  CourseListParams,
  CourseListResponse,
  CreateCourseInput,
  UpdateCourseInput,
  UpdateCourseStatusInput,
} from "@/features/admin-panel/courses/types/course.types";

export const courseApi = {
  async list(params?: CourseListParams) {
    const response = await api.get("/admin/masters/courses", {
      params,
    });

    return response.data.data as CourseListResponse;
  },

  async getById(id: string) {
    const response = await api.get(`/admin/masters/courses/${id}`);

    return response.data.data as Course;
  },

  async create(data: CreateCourseInput) {
    const response = await api.post("/admin/masters/courses", data);

    return response.data.data as Course;
  },

  async update(id: string, data: UpdateCourseInput) {
    const response = await api.patch(
      `/admin/masters/courses/${id}`,
      data,
    );

    return response.data.data as Course;
  },

  async updateStatus(id: string, data: UpdateCourseStatusInput) {
    const response = await api.patch(
      `/admin/masters/courses/${id}/status`,
      data,
    );

    return response.data.data as Course;
  },

  async delete(id: string) {
    const response = await api.delete(`/admin/masters/courses/${id}`);

    return response.data.data as { id: string; name: string };
  },
};
