export interface OperationsUser {
  id: string;
  fullName: string;
  email: string | null;
  mobile: string | null;
  role: "MANAGER";
  status: "ACTIVE";
  createdAt?: string;
}

export interface OperationsLoginInput {
  email: string;
  password: string;
}

export interface OperationsLoginResponse {
  user: OperationsUser;
  accessToken: string;
}

export interface OperationsRefreshResponse {
  accessToken: string;
}