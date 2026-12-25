import { api } from "@/config/axios";

import type {
  Subject,
  SubjectListParams,
  SubjectListResponse,
  CreateSubjectInput,
  UpdateSubjectInput,
  UpdateSubjectStatusInput,
} from "@/features/admin-panel/subjects/types/subject.types";

export const subjectApi = {
  async list(params?: SubjectListParams) {
    const response = await api.get("/admin/masters/subjects", {
      params,
    });

    return response.data.data as SubjectListResponse;
  },

  async getById(id: string) {
    const response = await api.get(`/admin/masters/subjects/${id}`);

    return response.data.data as Subject;
  },

  async create(data: CreateSubjectInput) {
    const response = await api.post("/admin/masters/subjects", data);

    return response.data.data as Subject;
  },

  async update(id: string, data: UpdateSubjectInput) {
    const response = await api.patch(
      `/admin/masters/subjects/${id}`,
      data,
    );

    return response.data.data as Subject;
  },

  async updateStatus(id: string, data: UpdateSubjectStatusInput) {
    const response = await api.patch(
      `/admin/masters/subjects/${id}/status`,
      data,
    );

    return response.data.data as Subject;
  },
};