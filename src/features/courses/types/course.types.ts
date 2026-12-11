
export interface CourseCategory {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
}

export interface Course {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  categories: CourseCategory[];
  createdAt: string | Date;
}

export interface CourseListParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  isActive?: boolean;
}

export interface CourseListResponse {
  courses: Course[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateCourseInput {
  name: string;
  slug?: string;
  categoryIds: string[];
}

export interface UpdateCourseInput {
  name?: string;
  slug?: string;
  categoryIds?: string[];
}

export interface UpdateCourseStatusInput {
  isActive: boolean;
}
