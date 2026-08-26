import { renderToStaticMarkup } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/(public)/page";

function renderHomePage(): string {
  const queryClient = new QueryClient();
  return renderToStaticMarkup(
    <QueryClientProvider client={queryClient}>
      <HomePage />
    </QueryClientProvider>
  );
}

describe("home-experience", () => {
  it("mantiene el orden estructural de la home aprobada", () => {
    const markup = renderHomePage();

    const heroIndex = markup.indexOf("El arte de");
    const benefitsIndex = markup.indexOf("ENVÍO GRATIS A PARTIR DE $50.000");
    const entrepreneurIndex = markup.indexOf("Convertite en revendedor");
    const featuredIndex = markup.indexOf("Nuestras elecciones");
    const categoriesIndex = markup.indexOf("Rituales de bienestar");
    const essenceIndex = markup.indexOf("Nuestra esencia.");

    expect(heroIndex).toBeGreaterThan(-1);
    expect(benefitsIndex).toBeGreaterThan(heroIndex);
    expect(entrepreneurIndex).toBeGreaterThan(benefitsIndex);
    expect(featuredIndex).toBeGreaterThan(entrepreneurIndex);
    expect(categoriesIndex).toBeGreaterThan(featuredIndex);
    expect(essenceIndex).toBeGreaterThan(categoriesIndex);
  });

  it("expone los textos y enlaces clave definidos por diseño", () => {
    const markup = renderHomePage();

    expect(markup).toContain("HASTA 40% DE DESCUENTO");
    expect(markup).toContain("COMBOS EXCLUSIVOS PARA EMPEZAR");
    expect(markup).toContain("ARMÁ TUS PROPIOS COMBOS");
    expect(markup).toContain('href="/login?for=reseller"');
    expect(markup).toContain('href="/tienda?category=perfumes"');
    expect(markup).toContain('href="/nosotros"');
    expect(markup).toContain("Seguinos en Instagram");
    expect(markup).toContain('href="https://instagram.com/equilibrame.ar"');
  });
});
