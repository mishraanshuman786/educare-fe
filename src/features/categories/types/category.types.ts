
export interface Category {
  id: string;
  name: string;
  slug: string;
  isActive: boolean;
  createdAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CategoryListResponse {
  categories: Category[];
  pagination: Pagination;
}

export interface CategoryListParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export interface CreateCategoryInput {
  name: string;
  slug?: string;
}

export interface UpdateCategoryInput {
  name?: string;
  slug?: string;
}

export interface UpdateCategoryStatusInput {
  isActive: boolean;
}
