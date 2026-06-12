export default function PoliticasPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-6">
      <h1 className="font-display text-4xl md:text-5xl text-primary font-light">
        Políticas de privacidad
      </h1>
      <div className="rounded-3xl border border-primary/10 bg-surface-container-low p-8 font-body text-sm leading-7 text-on-surface-variant">
        <p>
          Esta página es un placeholder legal del scaffold. La dejamos activa para que el footer no apunte a una ruta rota.
        </p>
        <p className="mt-4">
          Cuando avance el contenido legal definitivo, este espacio se reemplaza por la versión aprobada por negocio.
        </p>
      </div>
    </div>
  );
}
