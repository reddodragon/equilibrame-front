import { apiClient } from "@/lib/api-client";

export interface Fair {
  id: string;
  title: string;
  date: string;
  location: string;
  hours: string;
  description: string;
  tag: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFairInput {
  title: string;
  date: string;
  location: string;
  hours: string;
  description: string;
  tag: string;
  imageUrl?: string | null;
}

export const fairsService = {
  getAll: () => apiClient.get<Fair[]>("/fairs", { requiresAuth: false }),
  create: (input: CreateFairInput) => apiClient.post<Fair>("/fairs", input),
  update: (id: string, input: Partial<CreateFairInput>) => apiClient.patch<Fair>(`/fairs/${id}`, input),
  delete: (id: string) => apiClient.delete<{ success: boolean }>(`/fairs/${id}`),
  uploadFlyer: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return apiClient.post<{ url: string }>("/fairs/upload", formData);
  },
};
