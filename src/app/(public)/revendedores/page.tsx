import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function RevendedoresPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-left">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-light">Programa de Revendedores</h1>
        <p className="font-body text-on-surface-variant max-w-lg">
          Unite a nuestra red de revendedores independientes y generá excelentes ganancias mensuales vendiendo productos premium de Equli.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-accent-cream/25 p-8 md:p-12 rounded-3xl border border-primary/5">
        <div className="flex flex-col gap-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-primary font-medium">Hasta 45% de Margen</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Obtené los mejores descuentos del mercado en compras de volumen y maximizá tu rentabilidad.
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl text-primary font-medium">Combos Pre-armados</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1">
                Simplificá tu negocio con packs temáticos listos para ofrecer, con nuestras fragancias más vendidas.
              </p>
            </div>
          </div>

          <div className="mt-4">
            <Link href="/register?role=entrepreneur">
              <Button>Registrarme como Revendedor</Button>
            </Link>
          </div>
        </div>

        <div className="h-64 rounded-2xl bg-gradient-to-br from-primary/10 to-accent-sand/20 border border-primary/10 flex items-center justify-center p-8 text-center">
          <p className="font-display text-2xl italic text-primary">&ldquo;Emprendé con libertad y el respaldo de una marca premium&rdquo;</p>
        </div>
      </div>
    </div>
  );
}
