import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, beforeEach, it, vi } from "vitest";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { HomeFeaturedProductsSection } from "@/components/home/home-featured-products";
import { useCartStore } from "@/stores/cart-store";

beforeEach(() => {
  useCartStore.setState({ items: [], isOpen: false });
});

describe("HomeFeaturedProductsSection", () => {
  it("naviga a la ficha del producto desde Ver", () => {
    render(<HomeFeaturedProductsSection />);

    expect(screen.getByRole("link", { name: "Ver Aroma textil calma" })).toHaveAttribute(
      "href",
      "/tienda/aroma-textil-calma"
    );
  });

  it("usa un único redondeado en todas las tarjetas y destaca el precio", () => {
    const { container } = render(<HomeFeaturedProductsSection />);

    const cards = Array.from(container.querySelectorAll("[data-product-card]"));

    expect(cards).not.toHaveLength(0);
    expect(
      cards.every((card) => card.classList.contains("rounded-[5rem_0_5rem_0]"))
    ).toBe(true);
    expect(screen.getByText(/18\.900/)).toBeInTheDocument();
  });

  it("muestra cinco productos y permite navegar el carrusel", () => {
    const scrollTo = vi.fn();
    HTMLElement.prototype.scrollTo = scrollTo;

    const { container } = render(<HomeFeaturedProductsSection />);
    const carousel = screen.getByLabelText("Productos destacados");
    Object.defineProperties(carousel, {
      clientWidth: { configurable: true, value: 1000 },
      scrollWidth: { configurable: true, value: 2000 },
      scrollLeft: { configurable: true, writable: true, value: 0 },
    });

    expect(container.querySelectorAll("[data-product-card]")).toHaveLength(5);
    expect(screen.getByText("Luminous Serenity")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Ver productos siguientes" }));
    expect(scrollTo).toHaveBeenCalledWith({
      left: 850,
      behavior: "smooth",
    });

    carousel.scrollLeft = 1000;
    fireEvent.click(screen.getByRole("button", { name: "Ver productos siguientes" }));
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: 0,
      behavior: "smooth",
    });

    carousel.scrollLeft = 0;
    fireEvent.click(screen.getByRole("button", { name: "Ver productos anteriores" }));
    expect(scrollTo).toHaveBeenLastCalledWith({
      left: 1000,
      behavior: "smooth",
    });
  });

  it("muestra el corazón apagado y lo activa al agregar una unidad", () => {
    render(
      <>
        <HomeFeaturedProductsSection />
        <CartDrawer />
      </>
    );

    const addButton = screen.getByRole("button", {
      name: "Agregar Aroma textil calma al carrito",
    });
    expect(addButton).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(addButton);

    const state = useCartStore.getState();
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
    expect(state.isOpen).toBe(true);
    expect(
      screen.getByRole("button", {
        name: "Agregar otra unidad de Aroma textil calma al carrito",
      })
    ).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("dialog", { name: "Carrito de compras" })).toHaveClass("translate-x-0");
  });
});
