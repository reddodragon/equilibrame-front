"use client";

import * as React from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";

interface DetailInteractionProps {
  product: {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    scentProfile: string;
  };
}

export function DetailInteraction({ product }: DetailInteractionProps) {
  const [quantity, setQuantity] = React.useState(1);
  const addItem = useCartStore((state) => state.addItem);

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: quantity,
      imageUrl: product.imageUrl,
      scentProfile: product.scentProfile,
    });
  };

  return (
    <div className="pt-1">
      <div className="flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        {/* Selector de cantidad */}
        <div className="mx-auto flex w-full max-w-[140px] items-center justify-between rounded-full border border-surface-container bg-white px-4 py-3 sm:mx-0">
          <button
            onClick={handleDecrease}
            className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            aria-label="Disminuir cantidad"
            type="button"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="px-4 text-sm font-semibold font-body text-primary min-w-[24px] text-center">
            {quantity}
          </span>
          <button
            onClick={handleIncrease}
            className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            aria-label="Aumentar cantidad"
            type="button"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Añadir al carrito button */}
        <Button
          onClick={handleAddToCart}
          className="flex-1 bg-accent-mint text-primary px-8 py-4 font-label text-sm uppercase tracking-[0.16em] hover:bg-primary hover:text-white transition-all duration-200"
          type="button"
        >
          <ShoppingBag className="h-4 w-4" />
          Añadir al carrito
        </Button>
      </div>
    </div>
  );
}
