"use client";

import { useQuery } from "@tanstack/react-query";
import { catalogService } from "@/services/catalog-service";
import type { ProductQuery } from "@/types/catalog";

export const catalogQueryKeys = {
  categories: ["catalog", "categories"] as const,
  filters: ["catalog", "filters"] as const,
  products: (query: ProductQuery) => ["catalog", "products", query] as const,
};

export function useCategories() {
  return useQuery({
    queryKey: catalogQueryKeys.categories,
    queryFn: catalogService.getCategories,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCatalogFilters() {
  return useQuery({
    queryKey: catalogQueryKeys.filters,
    queryFn: catalogService.getFilters,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProducts(query: ProductQuery) {
  return useQuery({
    queryKey: catalogQueryKeys.products(query),
    queryFn: () => catalogService.getProducts(query),
    staleTime: 60 * 1000,
  });
}
