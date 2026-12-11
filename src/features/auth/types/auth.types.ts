export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: "ADMIN";
  status: "ACTIVE";
}

export interface AdminLoginInput {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  user: AdminUser;
  accessToken: string;
}

export interface AdminRefreshResponse {
  accessToken: string;
}