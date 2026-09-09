import { apiClient } from "@/lib/api-client";
import type { CreateFairInput, Fair } from "@/types/fair";

export type { CreateFairInput, Fair } from "@/types/fair";

export interface FairsRepository {
  readonly source: "api" | "demo";
  getAll(): Promise<Fair[]>;
  create(input: CreateFairInput): Promise<Fair>;
  update(id: string, input: Partial<CreateFairInput>): Promise<Fair>;
  delete(id: string): Promise<void>;
  uploadFlyer(file: File): Promise<{ url: string }>;
}

export function createFairsService(source: string): FairsRepository {
  if (source === "demo") {
    const readOnly = async (): Promise<never> => {
      throw new Error("Las ferias de demostración son de solo lectura. Cambiá la fuente a api para administrar ferias reales.");
    };
    return {
      source,
      getAll: async () => {
        const { DEMO_FAIRS } = await import("@/data/demo/fairs");
        return DEMO_FAIRS.map((fair) => ({ ...fair }));
      },
      create: readOnly,
      update: readOnly,
      delete: readOnly,
      uploadFlyer: readOnly,
    };
  }
  if (source !== "api") {
    throw new Error("NEXT_PUBLIC_FAIRS_SOURCE debe ser api o demo.");
  }
  return {
    source,
    getAll: () => apiClient.get<Fair[]>("/fairs", { requiresAuth: false }),
    create: (input) => apiClient.post<Fair>("/fairs", input),
    update: (id, input) => apiClient.patch<Fair>(`/fairs/${encodeURIComponent(id)}`, input),
    delete: (id) => apiClient.delete<void>(`/fairs/${encodeURIComponent(id)}`),
    uploadFlyer: (file) => {
      const formData = new FormData();
      formData.append("file", file);
      return apiClient.post<{ url: string }>("/fairs/upload", formData);
    },
  };
}

// Default to the API, never silently replace missing/broken real data with mocks.
export const fairsService = createFairsService(process.env.NEXT_PUBLIC_FAIRS_SOURCE ?? "api");
