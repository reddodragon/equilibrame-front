"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/products/product-card";
import { useProducts } from "@/hooks/use-catalog";

const FEATURED_PRODUCTS_QUERY = { featured: true, limit: 5 } as const;

export function HomeFeaturedProductsSection(): React.ReactNode {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const productsQuery = useProducts(FEATURED_PRODUCTS_QUERY);
  const featuredProducts = productsQuery.data?.items ?? [];

  const scrollCarousel = React.useCallback((direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
    const isAtStart = carousel.scrollLeft <= 1;
    const isAtEnd = carousel.scrollLeft >= maxScrollLeft - 1;
    const shouldWrap = (direction === 1 && isAtEnd) || (direction === -1 && isAtStart);
    const nextPosition = shouldWrap
      ? direction === 1
        ? 0
        : maxScrollLeft
      : Math.min(
          maxScrollLeft,
          Math.max(0, carousel.scrollLeft + direction * carousel.clientWidth * 0.85)
        );

    carousel.scrollTo({
      left: nextPosition,
      behavior: "smooth",
    });
  }, []);

  return (
    <section className="bg-primary py-14 text-on-primary md:py-20">
      <div className="mx-auto w-full max-w-[1504px] space-y-10 px-5 md:px-10 xl:px-0">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold tracking-[0.18em] text-accent-mint/80 uppercase">
              SELECCIÓN CURADA
            </p>
            <h2 className="font-display text-5xl italic leading-tight md:text-6xl">
              Nuestras elecciones
            </h2>
            <div className="h-0.5 w-10 bg-accent-warm" aria-hidden="true" />
            <p className="text-sm tracking-[0.08em] text-accent-mint md:text-base">
              Los favoritos para acompañar tus momentos de calma.
            </p>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button
              type="button"
              aria-label="Ver productos anteriores"
              onClick={() => scrollCarousel(-1)}
              className="group/arrow inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-mint/70 bg-primary text-accent-mint shadow-[0_8px_22px_rgba(0,0,0,0.18)] transition duration-200 hover:-translate-x-0.5 hover:border-accent-mint hover:bg-accent-mint hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-mint"
            >
              <ArrowLeft
                aria-hidden="true"
                strokeWidth={1.8}
                className="h-5 w-5 transition-transform group-hover/arrow:-translate-x-0.5"
              />
            </button>
            <button
              type="button"
              aria-label="Ver productos siguientes"
              onClick={() => scrollCarousel(1)}
              className="group/arrow inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-mint bg-accent-mint text-primary shadow-[0_8px_22px_rgba(0,0,0,0.18)] transition duration-200 hover:translate-x-0.5 hover:border-white hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-mint"
            >
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="h-5 w-5 transition-transform group-hover/arrow:translate-x-0.5"
              />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          aria-label="Productos destacados"
          className="grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-6 overflow-x-auto overscroll-x-contain scroll-smooth pt-4 pb-6 [scrollbar-width:none] md:auto-cols-[calc((100%_-_1.5rem)/2)] xl:auto-cols-[calc((100%_-_6rem)/4)] xl:gap-8 [&::-webkit-scrollbar]:hidden"
        >
          {productsQuery.isPending ? (
            <p className="py-12 text-sm text-accent-mint">Cargando selección...</p>
          ) : productsQuery.isError ? (
            <p className="py-12 text-sm text-accent-mint">
              La selección no está disponible en este momento.
            </p>
          ) : (
            featuredProducts.map((product) => (
              <div key={product.id} className="snap-start">
                <ProductCard product={product} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
