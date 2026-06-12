export default function NosotrosPage() {
  return (
    <div className="section-padding max-w-[var(--spacing-container)] mx-auto flex flex-col gap-8">
      <div className="flex flex-col gap-3 text-left">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-light">Sobre Nosotros</h1>
        <p className="font-body text-on-surface-variant max-w-lg">
          Conocé la historia y el propósito de bienestar que impulsa a Equli desde sus inicios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-6 text-left font-body text-base text-on-surface-variant leading-relaxed">
          <p>
            Nacimos con la premisa de que los aromas tienen el poder de transformar espacios y estados de ánimo de forma profunda. En <span className="font-semibold text-primary">Equli</span>, nos dedicamos a componer fragancias únicas que unen técnicas tradicionales de perfumería con ingredientes premium para el bienestar.
          </p>
          <p>
            Cada vela de cera de soja es vertida a mano, cada difusor es mezclado artesanalmente, y cada perfume de autor es diseñado en partidas limitadas para asegurar la excelencia en cada gota.
          </p>
          <p>
            Creemos en el comercio justo y en acompañar a nuestra comunidad de revendedoras y revendedores a crecer de forma independiente brindándoles productos que generan amor a primera vista y fidelidad en sus clientes.
          </p>
        </div>

        <div className="h-80 rounded-arch bg-gradient-to-br from-accent-sand/20 to-primary/10 border border-primary/5 flex items-center justify-center p-8 text-center">
          <p className="font-display text-3xl font-light italic text-primary">&ldquo;Armonía, pureza y bienestar en cada rincón&rdquo;</p>
        </div>
      </div>
    </div>
  );
}
