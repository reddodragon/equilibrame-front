"use client";

import * as React from "react";
import Link from "next/link";
import { X, ShoppingBag, Trash2, Plus, Minus } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem } = useCartStore();

  // Escuchar tecla Escape para cerrar el carrito
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, setIsOpen]);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 50000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const missingForFreeShipping = freeShippingThreshold - subtotal;

  // Formatear precios en ARS
  const formatPrice = (val: number) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-[#1b1c1a]/40 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Drawer Panel */}
      <div
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-[480px] flex-col border-l border-surface-container bg-surface shadow-2xl transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
      >
        {/* Header */}
        <div className="flex min-h-[76px] items-center justify-between border-b border-surface-container px-6">
          <div className="flex items-center gap-2 text-primary">
            <h2 className="font-label text-base font-bold uppercase tracking-[0.1em]">
              Tu carrito
              {items.length > 0 ? ` (${items.reduce((acc, item) => acc + item.quantity, 0)})` : ""}
            </h2>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 -mr-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
            aria-label="Cerrar carrito"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center">
              <div className="h-16 w-16 rounded-full bg-surface-container-low flex items-center justify-center text-primary-light">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-medium text-primary">
                  El carrito está vacío
                </h3>
                <p className="font-body text-xs text-on-surface-variant/80 max-w-[240px]">
                  Descubrí nuestras fragancias artesanales creadas para equilibrar tu día.
                </p>
              </div>
              <Link href="/tienda" onClick={() => setIsOpen(false)} className="mt-2">
                <Button variant="primary" className="text-xs">
                  EXPLORAR TIENDA
                </Button>
              </Link>
            </div>
          ) : (
            <>
              {/* Envío gratis alert banner */}
              <div className="space-y-1 bg-accent-cream px-6 py-4 text-xs leading-relaxed text-primary">
                {isFreeShipping ? (
                  <p className="font-semibold text-center text-accent-warm">
                    ¡Alcanzaste el ENVÍO GRATIS! ✦
                  </p>
                ) : (
                  <p className="text-center font-medium">
                    Estás a <span className="font-bold">{formatPrice(missingForFreeShipping)}</span> del <span className="font-bold">Envío Gratis</span>.
                  </p>
                )}
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden mt-2">
                  <div
                    className="bg-accent-warm h-full transition-all duration-500"
                    style={{
                      width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-4 divide-y divide-surface-container/60 p-6">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className={cn(
                      "flex gap-4 items-start",
                      index > 0 ? "pt-4" : ""
                    )}
                  >
                    {/* Image placeholder or real */}
                    <div
                      className="h-20 w-20 bg-surface-container-low rounded-lg bg-cover bg-center shrink-0 border border-surface-container/50"
                      style={{
                        borderRadius: "1rem 0 1rem 0",
                        backgroundImage: `url('${
                          item.imageUrl ||
                          "https://images.unsplash.com/photo-1635870224044-b508144c710c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200"
                        }')`,
                      }}
                    />

                    {/* Info */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-body text-sm font-semibold text-primary truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-on-surface-variant/40 hover:text-error transition-colors p-1"
                          aria-label={`Eliminar ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.scentProfile && (
                        <p className="text-[11px] text-accent-warm font-medium uppercase tracking-[0.1em]">
                          {item.scentProfile}
                        </p>
                      )}

                      <div className="flex justify-between items-center pt-2">
                        {/* Selector de cantidad */}
                        <div className="flex items-center border border-surface-container rounded-full bg-white px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                            aria-label="Disminuir cantidad"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold font-body text-primary min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="font-body text-sm font-semibold text-primary">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="space-y-4 border-t border-surface-container bg-surface p-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-body text-on-surface-variant font-medium">
                Subtotal
              </span>
              <span className="font-body text-xl font-bold text-primary">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="text-[11px] text-on-surface-variant/70 leading-relaxed">
              Los costos de envío e impuestos se calculan al finalizar la compra.
            </p>

            <div className="space-y-2 pt-2">
              <Link href="/tienda" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-accent-stone py-3.5 font-label text-sm uppercase tracking-[0.14em]">
                  INICIAR COMPRA
                </Button>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="w-full py-2.5 text-xs font-semibold text-primary hover:text-accent-deep transition-colors text-center uppercase tracking-[0.08em] cursor-pointer"
              >
                Seguir comprando
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
