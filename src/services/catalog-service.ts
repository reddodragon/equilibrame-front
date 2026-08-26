import { apiClient } from "@/lib/api-client";
import type {
  CatalogCategory,
  CatalogFilters,
  CatalogProduct,
  ProductListResponse,
  ProductQuery,
} from "@/types/catalog";

function buildProductQuery(query: ProductQuery): string {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      params.set(key, String(value));
    }
  });

  const search = params.toString();
  return search ? `/products?${search}` : "/products";
}

export const catalogService = {
  getCategories: () =>
    apiClient.get<CatalogCategory[]>("/categories", { requiresAuth: false }),
  getFilters: () =>
    apiClient.get<CatalogFilters>("/products/filters", { requiresAuth: false }),
  getProduct: (slug: string) =>
    apiClient.get<CatalogProduct>(`/products/${encodeURIComponent(slug)}`, {
      requiresAuth: false,
    }),
  getProducts: (query: ProductQuery = {}) =>
    apiClient.get<ProductListResponse>(buildProductQuery(query), {
      requiresAuth: false,
    }),
};
