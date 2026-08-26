import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/lib/api-client";
import { catalogService } from "@/services/catalog-service";

vi.mock("@/lib/api-client", () => ({
  apiClient: {
    get: vi.fn(),
  },
}));

describe("catalogService", () => {
  beforeEach(() => {
    vi.mocked(apiClient.get).mockReset();
  });

  it("serializa filtros de productos y marca la consulta como pública", async () => {
    vi.mocked(apiClient.get).mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 12,
      totalPages: 0,
    });

    await catalogService.getProducts({
      category: "home-sprays",
      scentProfile: "madera",
      featured: true,
      limit: 12,
    });

    expect(apiClient.get).toHaveBeenCalledWith(
      "/products?category=home-sprays&scentProfile=madera&featured=true&limit=12",
      { requiresAuth: false }
    );
  });

  it("codifica el slug del detalle", async () => {
    vi.mocked(apiClient.get).mockResolvedValue(null);

    await catalogService.getProduct("producto con espacios");

    expect(apiClient.get).toHaveBeenCalledWith("/products/producto%20con%20espacios", {
      requiresAuth: false,
    });
  });
});
