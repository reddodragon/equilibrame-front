import * as React from "react";
import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePageView } from "@/components/home/home-page";
import { renderWithQueryClient } from "@/test/render-with-query-client";

describe("HomePageView", () => {
  it("presenta la propuesta para revendedores y sus beneficios", () => {
    renderWithQueryClient(<HomePageView />);

    expect(
      screen.getByRole("heading", { name: "Convertite en revendedor" })
    ).toBeInTheDocument();
    expect(screen.getByText("HASTA 40% DE DESCUENTO")).toBeInTheDocument();
    expect(screen.getByText("COMBOS EXCLUSIVOS PARA EMPEZAR")).toBeInTheDocument();
    expect(screen.getByText("ARMÁ TUS PROPIOS COMBOS")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /QUIERO SER REVENDEDOR/ })).toHaveAttribute(
      "href",
      "/login?for=reseller"
    );
  });
});
