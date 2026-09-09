export type UserRole = "USER" | "ENTREPRENEUR" | "ADMIN" | "EMPLOYEE";
export type AuthProviderName = "LOCAL" | "GOOGLE";

export interface AuthUser {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  phone: string | null;
  role: UserRole;
  provider: AuthProviderName;
  avatarUrl: string | null;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}
