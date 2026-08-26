"use client";

import * as React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { CatalogProduct } from "@/types/catalog";
import { useCartStore } from "@/stores/cart-store";

const priceFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export function ProductCard({ product }: { product: CatalogProduct }): React.ReactNode {
  const isInCart = useCartStore((state) =>
    state.items.some((item) => item.id === product.id)
  );
  const addItem = useCartStore((state) => state.addItem);
  const setIsOpen = useCartStore((state) => state.setIsOpen);
  const handleAddToCart = React.useCallback(() => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      imageUrl: product.imageUrl,
      scentProfile: product.scentProfile,
    });
    setIsOpen(true);
  }, [addItem, product, setIsOpen]);

  return (
    <article
      data-product-card
      className="group flex h-full flex-col overflow-hidden rounded-[5rem_0_5rem_0] border border-[#dfdbd3] bg-white text-on-surface shadow-[0_18px_42px_rgba(23,54,46,0.12)] ring-1 ring-[#17362e]/[0.03] transition duration-300 ease-out hover:-translate-y-2 hover:border-accent-mint hover:shadow-[0_30px_65px_rgba(23,54,46,0.2)] focus-within:-translate-y-2 focus-within:border-accent-mint focus-within:shadow-[0_30px_65px_rgba(23,54,46,0.2)]"
    >
      <div className="relative overflow-hidden">
        <Link
          aria-label={`Ver ${product.name}`}
          className="block"
          href={`/tienda/${product.id}`}
        >
          <div
            className="relative h-72 bg-accent-cream bg-cover bg-center transition duration-500 ease-out group-hover:scale-[1.035] group-focus-within:scale-[1.035]"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.18) 100%), url('${product.imageUrl}')`,
            }}
          />
        </Link>

        <button
          aria-label={`${isInCart ? "Agregar otra unidad de" : "Agregar"} ${product.name} al carrito`}
          aria-pressed={isInCart}
          className={`absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_6px_14px_rgba(0,0,0,0.12)] transition duration-200 hover:scale-110 ${
            isInCart ? "text-[#D32F2F]" : "text-primary/55 hover:text-[#D32F2F]"
          }`}
          type="button"
          onClick={handleAddToCart}
        >
          <Heart
            className={`h-4 w-4 ${isInCart ? "fill-current" : "fill-transparent"}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex-1 space-y-2 px-[1.375rem] pt-4">
        <h2 className="font-display text-[1.75rem] font-medium leading-tight text-primary">
          {product.name}
        </h2>
        <p className="text-sm leading-6 text-on-surface-variant">
          {product.description}
        </p>
      </div>

      <div className="flex items-end justify-between gap-5 px-8 pb-8 pt-5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent-warm/80">
            Precio
          </p>
          <p className="mt-1 text-2xl font-semibold leading-none text-accent-warm">
            {priceFormatter.format(product.price)}
          </p>
        </div>

        <Link
          className="inline-flex shrink-0 items-center justify-center rounded-pill bg-accent-mint px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-primary transition hover:bg-accent-stone hover:text-white"
          href={`/tienda/${product.id}`}
        >
          Ver
        </Link>
      </div>
    </article>
  );
}
