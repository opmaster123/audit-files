export interface RegisterProfile {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  avatar?: string | null;
  phoneNumber: string;
  birthDate?: string | Date | null;
  jobTitle: string;
  company?: string | null;
  experienceYears?: number | null;
}

export type UpdateProfile = Partial<Omit<RegisterProfile, 'email' | 'password'>>;

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatar?: string | null;
  phoneNumber: string;
  birthDate?: string | Date | null;
  jobTitle: string;
  company?: string | null;
  experienceYears?: number | null;
  paid: boolean;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface LoginResponse {
  success: boolean;
  user?: AuthUser;
}

export interface RegisterResponse {
  success: boolean;
}

export interface LogoutResponse {
  success: boolean;
}

export interface ChangePasswordResponse {
  success: boolean;
  message?: string;
}
