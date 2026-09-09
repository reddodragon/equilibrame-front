"use client";

import { useQuery } from "@tanstack/react-query";
import { fairsService } from "@/services/fairs-service";

export const fairKeys = {
  all: ["fairs"] as const,
  list: ["fairs", fairsService.source] as const,
};

export function useFairs() {
  return useQuery({
    queryKey: fairKeys.list,
    queryFn: () => fairsService.getAll(),
    staleTime: 60_000,
  });
}
