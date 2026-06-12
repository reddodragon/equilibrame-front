import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-left">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-light">
          Tu carrito
        </h1>
        <p className="font-body text-on-surface-variant max-w-lg">
          El carrito está preparado, pero el flujo de compra completo llega en el siguiente slice.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-dashed border-primary/20 bg-primary-light/5 p-12 text-center">
        <ShoppingBag className="h-10 w-10 text-primary" />
        <p className="font-body text-sm text-on-surface-variant max-w-md">
          Ya dejamos la ruta activa para que la navegación del layout no apunte a páginas inexistentes.
        </p>
        <Link href="/tienda">
          <Button>Ir a la tienda</Button>
        </Link>
      </div>
    </div>
  );
}
