"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useCatalogFilters, useCategories, useProducts } from "@/hooks/use-catalog";
import { cn } from "@/lib/utils";

export default function TiendaPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const selectedCategory = categoryFromUrl ?? "todos";
  const [selectedScent, setSelectedScent] = React.useState("todos");
  const [searchQuery, setSearchQuery] = React.useState("");
  const deferredSearchQuery = React.useDeferredValue(searchQuery.trim());
  const categoriesQuery = useCategories();
  const filtersQuery = useCatalogFilters();
  const productQuery = React.useMemo(
    () => ({
      category: selectedCategory === "todos" ? undefined : selectedCategory,
      scentProfile: selectedScent === "todos" ? undefined : selectedScent,
      search: deferredSearchQuery || undefined,
      limit: 100,
    }),
    [deferredSearchQuery, selectedCategory, selectedScent]
  );
  const productsQuery = useProducts(productQuery);
  const categories = React.useMemo(
    () => [{ id: "all", slug: "todos", name: "Todos" }, ...(categoriesQuery.data ?? [])],
    [categoriesQuery.data]
  );
  const scentProfiles = React.useMemo(
    () => [
      { slug: "todos", name: "Todos los Aromas" },
      ...(filtersQuery.data?.scentProfiles ?? []),
    ],
    [filtersQuery.data]
  );
  const products = productsQuery.data?.items ?? [];

  function selectCategory(category: string) {
    const nextSearchParams = new URLSearchParams(searchParams.toString());
    if (category === "todos") {
      nextSearchParams.delete("category");
    } else {
      nextSearchParams.set("category", category);
    }

    const query = nextSearchParams.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="mx-auto flex w-full max-w-[1632px] flex-col px-5 pb-20 pt-12 md:px-12 md:pt-16 xl:px-16">
        <header className="max-w-4xl space-y-4">
          <p className="font-label text-sm font-bold uppercase tracking-[0.16em] text-accent-warm">
            Selección artesanal
          </p>
          <h1 className="font-display text-5xl font-medium leading-tight text-primary md:text-[3.375rem]">
            Vestí tus espacios con calma
          </h1>
          <p className="text-base leading-[1.6] text-on-surface-variant">
            Explorá nuestro catálogo de fragancias artesanales, velas de soja y elementos de bienestar.
          </p>
        </header>

        <section
          aria-label="Filtros de productos"
          className="my-10"
        >
          <div className="space-y-7 py-2">
            <fieldset className="space-y-4">
              <legend className="mx-auto text-center font-label text-[11px] font-bold uppercase tracking-[0.16em] text-on-surface-variant">
                Explorá por categoría
              </legend>
              <div className="flex flex-wrap justify-center gap-2.5 md:gap-3">
                {categories.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    aria-pressed={selectedCategory === category.slug}
                    onClick={() => selectCategory(category.slug)}
                    className={cn(
                      "min-w-[120px] rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-200",
                      selectedCategory === category.slug
                        ? "border-[#caa889] bg-white text-primary shadow-[0_10px_24px_rgba(23,54,46,0.08)]"
                        : "border-transparent bg-[#f6f1eb] text-on-surface-variant hover:border-[#ddd2c7] hover:bg-white hover:text-primary"
                    )}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.45fr)_auto]">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-primary">
                  Buscar
                </span>
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Fragancia, vela, difusor..."
                  controlClassName="border-surface-container shadow-none"
                  rightAdornment={
                    <button
                      type="button"
                      aria-label="Limpiar búsqueda"
                      onClick={() => setSearchQuery("")}
                      className={cn(
                        "text-xs font-semibold text-accent-stone underline decoration-accent-warm underline-offset-4 transition hover:text-primary",
                        searchQuery ? "visible opacity-100" : "invisible opacity-0"
                      )}
                    >
                      Limpiar
                    </button>
                  }
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-primary">
                  Familia olfativa
                </span>
                <Select
                  value={selectedScent}
                  onChange={(event) => setSelectedScent(event.target.value)}
                  controlClassName="border-surface-container shadow-none"
                >
                  {scentProfiles.map((scent) => (
                    <option key={scent.slug} value={scent.slug}>
                      {scent.name}
                    </option>
                  ))}
                </Select>
              </label>

              <div className="flex h-12 items-center justify-between gap-5 md:justify-end">
                <p
                  role="status"
                  className="whitespace-nowrap text-sm text-on-surface-variant"
                >
                  {productsQuery.isPending ? (
                    "Cargando productos..."
                  ) : (
                    <>
                      <strong className="font-semibold text-primary">
                        {productsQuery.data?.total ?? 0}
                      </strong>{" "}
                      {productsQuery.data?.total === 1 ? "resultado" : "resultados"}
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </section>

        {productsQuery.isPending ? (
          <div className="py-16 text-center text-sm text-on-surface-variant">
            Cargando catálogo...
          </div>
        ) : productsQuery.isError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center" role="alert">
            <h2 className="font-display text-3xl text-primary">No pudimos cargar el catálogo</h2>
            <button
              type="button"
              className="mt-4 text-sm font-semibold text-accent-warm underline underline-offset-4"
              onClick={() => void productsQuery.refetch()}
            >
              Reintentar
            </button>
          </div>
        ) : products.length ? (
          <div className="grid items-stretch gap-8 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-surface-container px-6 py-16 text-center">
            <h2 className="font-display text-3xl text-primary">No encontramos coincidencias</h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              Probá con otra búsqueda o ajustá los filtros.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
