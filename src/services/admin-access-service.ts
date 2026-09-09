import { apiClient } from "@/lib/api-client";
import type { UserRole } from "@/types/auth";

export interface AdminAccess {
  role: UserRole;
  permissions: string[];
}

export const adminAccessService = {
  getAccess: () => apiClient.get<AdminAccess>("/admin/access"),
};
