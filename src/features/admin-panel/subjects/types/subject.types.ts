export interface Subject {
  id: string;
  name: string;
  isActive: boolean;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface SubjectListResponse {
  subjects: Subject[];
  pagination: Pagination;
}

export interface SubjectListParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface CreateSubjectInput {
  name: string;
}

export interface UpdateSubjectInput {
  name?: string;
}

export interface UpdateSubjectStatusInput {
  isActive: boolean;
}