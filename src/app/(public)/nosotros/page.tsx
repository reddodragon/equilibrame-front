export default function NosotrosPage() {
  return (
    <div className="bg-surface">
      <section className="mx-auto flex min-h-[610px] w-full max-w-[1632px] flex-col gap-12 px-5 py-12 md:px-12 md:py-16 xl:px-16">
        <header className="space-y-3">
          <p className="font-label text-sm font-bold uppercase tracking-[0.16em] text-accent-warm">
            Nuestro propósito
          </p>
          <h1 className="font-display text-5xl font-medium text-primary md:text-[3.375rem]">
            Sobre Nosotros
          </h1>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[600px_500px] lg:justify-between lg:gap-20">
          <div className="flex flex-col gap-6 text-base leading-[1.65] text-on-surface-variant">
            <p>
              Nacimos con la premisa de que los aromas tienen el poder de transformar espacios y estados de ánimo de forma profunda. En Equilíbrame, nos dedicamos a componer fragancias únicas que unen técnicas tradicionales de perfumería con ingredientes premium para el bienestar.
            </p>
            <p>
              Cada vela de cera de soja es vertida a mano, cada difusor es mezclado artesanalmente, y cada perfume de autor es diseñado en partidas limitadas para asegurar la excelencia en cada gota.
            </p>
          </div>

          <div
            className="h-[350px] overflow-hidden bg-accent-cream bg-cover bg-center"
            style={{
              borderRadius: "0 5rem 5rem 0",
              backgroundImage:
                "linear-gradient(90deg,rgba(235,226,217,.45),rgba(235,226,217,.18)),url('https://images.unsplash.com/photo-1759793500391-24a07d5a1269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
            }}
            role="img"
            aria-label="Composición editorial de fragancias Equilíbrame"
          />
        </div>
      </section>
    </div>
  );
}
