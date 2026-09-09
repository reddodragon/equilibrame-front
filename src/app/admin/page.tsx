const modules = [
  ["Catálogo", "Categorías, productos, presentaciones, imágenes y stock."],
  ["Usuarios", "Cuentas, activación y asignación de roles con auditoría."],
  ["Contenido de inicio", "Dos secciones generales y selecciones para revendedores."],
  ["Combos y encargos", "Solicitudes de revendedores sin descontar existencias."],
  ["Ventas y métricas", "Gráficos basados en ventas confirmadas, no en encargos."],
] as const;

export default function AdminPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-3xl space-y-3">
        <h1 className="font-display text-4xl md:text-5xl">Panel administrador</h1>
        <p className="text-on-surface-variant">Primera etapa: acceso protegido. Los módulos siguientes todavía no están habilitados; se implementarán por etapas.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {modules.map(([title, description]) => (
          <article key={title} className="space-y-3 rounded-2xl border border-surface-container bg-white p-6">
            <p className="text-sm font-semibold text-on-surface-variant">Pendiente de implementación</p>
            <h2 className="font-display text-3xl">{title}</h2>
            <p className="text-on-surface-variant">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
