import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "@/stores/cart-store";

beforeEach(() => {
  useCartStore.setState({ items: [], isOpen: false });
});

describe("cart store quantity behavior", () => {
  it("accumula quantity al agregar el mismo producto más de una vez", () => {
    const addItem = useCartStore.getState().addItem;

    addItem({
      id: "aroma-textil-calma",
      name: "Aroma textil calma",
      price: 18900,
      quantity: 1,
      imageUrl: "https://example.com/aroma.jpg",
      scentProfile: "madera",
    });

    addItem({
      id: "aroma-textil-calma",
      name: "Aroma textil calma",
      price: 18900,
      quantity: 1,
      imageUrl: "https://example.com/aroma.jpg",
      scentProfile: "madera",
    });

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it("actualiza quantity de manera determinística y elimina cuando llega a cero", () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem({
      id: "vela-ritual-noche",
      name: "Vela ritual de noche",
      price: 31900,
      quantity: 1,
      imageUrl: "https://example.com/vela.jpg",
      scentProfile: "dulce",
    });

    updateQuantity("vela-ritual-noche", 3);
    expect(useCartStore.getState().items[0].quantity).toBe(3);

    updateQuantity("vela-ritual-noche", 0);
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
