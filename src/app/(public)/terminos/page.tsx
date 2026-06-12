export default function TerminosPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-6">
      <h1 className="font-display text-4xl md:text-5xl text-primary font-light">
        Términos del servicio
      </h1>
      <div className="rounded-3xl border border-primary/10 bg-surface-container-low p-8 font-body text-sm leading-7 text-on-surface-variant">
        <p>
          Esta ruta quedó creada en el scaffold para que la navegación legal del footer sea válida desde ahora.
        </p>
        <p className="mt-4">
          El texto definitivo se podrá completar cuando producto y negocio definan las políticas comerciales finales.
        </p>
      </div>
    </div>
  );
}
