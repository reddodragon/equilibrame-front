import { Sparkles } from "lucide-react";

export default function TiendaPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-left">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-light">Nuestra Tienda</h1>
        <p className="font-body text-on-surface-variant max-w-lg">
          Explorá nuestro catálogo completo de perfumes de autor y fragancias artesanales.
        </p>
      </div>

      <div className="flex flex-col items-center justify-center p-16 border border-dashed border-primary/20 rounded-2xl bg-primary-light/5 text-center gap-4">
        <Sparkles className="h-10 w-10 text-primary-light" />
        <h3 className="font-display text-2xl font-medium text-primary">El Catálogo estará listo pronto</h3>
        <p className="font-body text-sm text-on-surface-variant max-w-sm">
          Estamos cargando nuestras fragancias de la nueva temporada. Volvé en unos días para realizar tu compra.
        </p>
      </div>
    </div>
  );
}
