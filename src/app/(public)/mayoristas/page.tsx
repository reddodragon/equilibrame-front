import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function MayoristasPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-left">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-light">Ventas Mayoristas</h1>
        <p className="font-body text-on-surface-variant max-w-lg">
          Abastecé tu local comercial o showroom con fragancias artesanales de autor y elementos de bienestar de máxima calidad.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-surface-container-low p-8 md:p-12 rounded-3xl border border-primary/5">
        <div className="flex flex-col gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-primary font-medium">Precios por Volumen</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Accedé de forma transparente a una escala de precios automatizada directamente en el carrito de compras.
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-primary font-medium">Facturación y Envíos Exclusivos</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Manejamos envíos expreso a todo el país y emitimos factura A y B según corresponda.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <Link href="/register?role=entrepreneur">
              <Button>Registrar Comercio / Distribuidor</Button>
            </Link>
          </div>
        </div>

        <div className="h-64 rounded-2xl bg-gradient-to-tr from-accent-sand/10 to-primary/20 border border-primary/10 flex items-center justify-center p-8 text-center">
          <p className="font-display text-2xl italic text-primary">&ldquo;Una propuesta estética refinada para diferenciar tu catálogo comercial&rdquo;</p>
        </div>
      </div>
    </div>
  );
}
