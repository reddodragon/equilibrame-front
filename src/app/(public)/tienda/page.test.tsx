import * as React from "react";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TiendaPage from "@/app/(public)/tienda/page";
import { catalogService } from "@/services/catalog-service";
import {
  CATALOG_CATEGORIES,
  CATALOG_FILTERS,
  getProductList,
} from "@/test/catalog-fixtures";
import { renderWithQueryClient } from "@/test/render-with-query-client";

vi.mock("@/services/catalog-service", () => ({
  catalogService: {
    getCategories: vi.fn(),
    getFilters: vi.fn(),
    getProduct: vi.fn(),
    getProducts: vi.fn(),
  },
}));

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
    vi.mocked(catalogService.getCategories).mockResolvedValue(CATALOG_CATEGORIES);
    vi.mocked(catalogService.getFilters).mockResolvedValue(CATALOG_FILTERS);
    vi.mocked(catalogService.getProducts).mockImplementation((query) =>
      Promise.resolve(getProductList(query ?? {}))
    );
    replace.mockImplementation((url: string) => {
      currentSearchParams = new URLSearchParams(url.split("?")[1] ?? "");
    });
  });

  it("expone todas las categorías primarias sin recortes", async () => {
    renderWithQueryClient(<TiendaPage />);
    const categoryFilters = screen.getByRole("group", { name: "Explorá por categoría" });

    await waitFor(() =>
      expect(within(categoryFilters).getAllByRole("button")).toHaveLength(
        CATALOG_CATEGORIES.length + 1
      )
    );
    expect(within(categoryFilters).getByRole("button", { name: "Difusores" })).toBeInTheDocument();
    expect(
      within(categoryFilters).getByRole("button", { name: "Esencias puras" })
    ).toBeInTheDocument();
    expect(within(categoryFilters).getByRole("button", { name: "Hornillos" })).toBeInTheDocument();
  });

  it("filtra por categorías nuevas y respeta el estado vacío", async () => {
    const { rerender } = renderWithQueryClient(<TiendaPage />);
    const categoryFilters = screen.getByRole("group", { name: "Explorá por categoría" });

    fireEvent.click(await within(categoryFilters).findByRole("button", { name: "Difusores" }));
    rerender(<TiendaPage />);

    expect(await screen.findByText("Difusor aura terracota")).toBeInTheDocument();
    expect(screen.getByText("Difusor Citrus Zen")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("2 resultados"));

    fireEvent.click(within(categoryFilters).getByRole("button", { name: "Hornillos" }));
    rerender(<TiendaPage />);

    expect(
      await screen.findByRole("heading", { name: "No encontramos coincidencias" })
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("0 resultados");
  });

  it("aplica la categoría recibida por URL y mantiene la navegación sincronizada", async () => {
    currentSearchParams = new URLSearchParams("category=difusores");
    renderWithQueryClient(<TiendaPage />);

    expect(await screen.findByRole("button", { name: "Difusores" })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(await screen.findByText("Difusor aura terracota")).toBeInTheDocument();
    expect(screen.queryByText("Aroma textil calma")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Velas" }));

    expect(replace).toHaveBeenCalledWith("/tienda?category=velas", { scroll: false });
  });

  it("limpia únicamente la búsqueda sin desplazar ni reiniciar los demás filtros", async () => {
    const { rerender } = renderWithQueryClient(<TiendaPage />);

    fireEvent.click(await screen.findByRole("button", { name: "Difusores" }));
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
