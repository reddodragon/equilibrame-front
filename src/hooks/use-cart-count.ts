"use client";

import { useCartStore } from "@/stores/cart-store";

export function useCartCount(): number {
  return useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
}
