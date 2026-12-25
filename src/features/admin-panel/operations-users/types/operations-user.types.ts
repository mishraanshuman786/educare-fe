
export interface OperationsUser {
  id: string;
  fullName: string;
  email: string | null;
  mobile: string;
  role: "MANAGER";
  status: "ACTIVE" | "SUSPENDED" | "DRAFT" | "PENDING_VERIFICATION" | "REJECTED";
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface OperationsUsersPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OperationsUsersListResponse {
  users: OperationsUser[];
  pagination: OperationsUsersPagination;
}

export interface CreateOperationsUserInput {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
}

export interface UpdateOperationsUserInput {
  fullName?: string;
  email?: string;
  mobile?: string;
}

export interface UpdateOperationsUserStatusInput {
  isActive: boolean;
}

export interface UpdateOperationsUserPasswordInput {
  password: string;
}
