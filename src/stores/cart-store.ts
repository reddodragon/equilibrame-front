import { create } from "zustand";
import type { CartState } from "@/types/cart";

export const useCartStore = create<CartState>((set) => ({
  items: [],
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  addItem: (item) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
          ),
          isOpen: true, // Auto-open when adding
        };
      }
      return {
        items: [...state.items, item],
        isOpen: true, // Auto-open when adding
      };
    }),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),
  updateQuantity: (id, quantity) =>
    set((state) => {
      if (quantity <= 0) {
        return {
          items: state.items.filter((i) => i.id !== id),
        };
}
      return {
        items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      };
    }),
  clearCart: () => set({ items: [] }),
}));
