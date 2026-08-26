import * as React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TiendaPage from "@/app/(public)/tienda/page";
import { CATEGORIES } from "@/lib/products-data";

const replace = vi.fn();
let currentSearchParams = new URLSearchParams();

vi.mock("next/navigation", () => ({
  usePathname: () => "/tienda",
  useRouter: () => ({ replace }),
  useSearchParams: () => currentSearchParams,
}));

describe("TiendaPage", () => {
  beforeEach(() => {
    replace.mockClear();
    currentSearchParams = new URLSearchParams();
    replace.mockImplementation((url: string) => {
      currentSearchParams = new URLSearchParams(url.split("?")[1] ?? "");
    });
  });

  it("expone todas las categorías primarias sin recortes", () => {
    render(<TiendaPage />);

    const categoryFilters = screen.getByRole("group", { name: "Explorá por categoría" });

    expect(within(categoryFilters).getAllByRole("button")).toHaveLength(CATEGORIES.length);
    expect(within(categoryFilters).getByRole("button", { name: "Difusores" })).toBeInTheDocument();
    expect(within(categoryFilters).getByRole("button", { name: "Esencias puras" })).toBeInTheDocument();
    expect(within(categoryFilters).getByRole("button", { name: "Hornillos" })).toBeInTheDocument();
  });

  it("filtra por categorías nuevas y respeta el estado vacío", () => {
    const { rerender } = render(<TiendaPage />);

    const categoryFilters = screen.getByRole("group", { name: "Explorá por categoría" });

    fireEvent.click(within(categoryFilters).getByRole("button", { name: "Difusores" }));
    rerender(<TiendaPage />);

    expect(screen.getByText("Difusor aura terracota")).toBeInTheDocument();
    expect(screen.getByText("Difusor Citrus Zen")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("2 resultados");

    fireEvent.click(within(categoryFilters).getByRole("button", { name: "Hornillos" }));
    rerender(<TiendaPage />);

    expect(screen.getByRole("heading", { name: "No encontramos coincidencias" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("0 resultados");
  });

  it("aplica la categoría recibida por URL y mantiene la navegación sincronizada", () => {
    currentSearchParams = new URLSearchParams("category=difusores");
    render(<TiendaPage />);

    expect(screen.getByRole("button", { name: "Difusores" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByText("Difusor aura terracota")).toBeInTheDocument();
    expect(screen.queryByText("Aroma textil calma")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Velas" }));

    expect(replace).toHaveBeenCalledWith("/tienda?category=velas", { scroll: false });
  });

  it("limpia únicamente la búsqueda sin desplazar ni reiniciar los demás filtros", () => {
    const { rerender } = render(<TiendaPage />);

    fireEvent.click(screen.getByRole("button", { name: "Difusores" }));
    rerender(<TiendaPage />);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "citrus" } });

    const clearSearch = screen.getByRole("button", { name: "Limpiar búsqueda" });
    expect(clearSearch).toHaveClass("visible");

    fireEvent.click(clearSearch);

    expect(screen.getByRole("searchbox")).toHaveValue("");
    expect(screen.getByRole("button", { name: "Difusores" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });
});
