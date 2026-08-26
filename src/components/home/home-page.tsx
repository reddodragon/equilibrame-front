import Link from "next/link";
import { ArrowRight, Check, RefreshCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import {
  categoryTiles,
  essencePhotos,
  heroVisualAccents,
  homeBenefits,
  resellerBenefits,
  type HomeBenefit,
  type HomeHeroVisualAccent,
} from "@/components/home/home-content";
import { HomeFeaturedProductsSection } from "@/components/home/home-featured-products";

const containerClassName = "mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0";
const primaryLinkClassName =
  "inline-flex items-center justify-center gap-2 rounded-pill bg-accent-mint px-6 py-4 text-center text-sm font-semibold tracking-[0.16em] text-primary transition hover:bg-primary hover:text-on-primary";
const secondaryLinkClassName =
  "inline-flex items-center justify-center gap-2 rounded-pill border border-primary px-6 py-4 text-center text-sm font-semibold tracking-[0.08em] text-primary transition hover:bg-primary hover:text-on-primary";

function renderBenefitIcon(icon: HomeBenefit["icon"]): React.ReactNode {
  if (icon === "truck") {
    return <Truck className="h-5 w-5" aria-hidden="true" />;
  }

  if (icon === "shield") {
    return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }

  return <RefreshCw className="h-5 w-5" aria-hidden="true" />;
}

function HeroAccent({ accent }: { accent: HomeHeroVisualAccent }): React.ReactNode {
  return (
    <span
      aria-hidden="true"
      className="absolute text-[2.75rem] font-semibold text-accent-mint/80 md:text-[4.5rem]"
      style={{
        left: accent.left,
        right: accent.right,
        top: accent.top,
      }}
    >
      {accent.kind === "heart" ? "♥" : "✦"}
    </span>
  );
}

// Componentes decorativos de naturaleza (SVGs)
function BotanicalMonstera({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tallo principal */}
      <path
        d="M50 95 L50 30"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Cuerpo de la hoja (Monstera) */}
      <path
        d="M50 85 C35 85 22 78 22 70 C22 66 26 65 30 67 C32 68 34 68 35 67 C25 61 18 55 18 47 C18 43 23 42 27 45 C30 47 34 48 35 45 C28 35 22 26 30 20 C34 17 38 21 40 25 C42 29 44 32 46 30 C45 22 46 15 50 15 C54 15 55 22 54 30 C56 32 58 29 60 25 C62 21 66 17 70 20 C78 26 72 35 65 45 C66 48 70 47 73 45 C77 42 82 43 82 47 C82 55 75 61 65 67 C66 68 68 68 70 67 C74 65 78 66 78 70 C78 78 65 85 50 85 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      {/* Nervaduras internas */}
      <path d="M50 65 Q 40 60 30 58" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
      <path d="M50 55 Q 60 50 70 48" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
      <path d="M50 45 Q 42 40 35 35" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
      <path d="M50 35 Q 58 30 65 25" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function BotanicalEucalyptus({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rama principal */}
      <path
        d="M15 90 C 25 75 45 45 60 10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Hojas redondeadas y opuestas/alternadas */}
      {/* Hoja 1 - Izquierda inferior */}
      <path
        d="M22 80 C 5 80 2 65 15 60 C 25 58 28 72 22 80 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {/* Hoja 2 - Derecha inferior */}
      <path
        d="M32 68 C 45 75 55 65 48 55 C 40 48 35 58 32 68 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {/* Hoja 3 - Izquierda media */}
      <path
        d="M40 52 C 25 52 20 40 32 35 C 42 32 45 45 40 52 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {/* Hoja 4 - Derecha media */}
      <path
        d="M48 36 C 60 40 68 30 58 22 C 50 16 45 28 48 36 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      {/* Hoja 5 - Ápice / Punta */}
      <path
        d="M60 10 C 55 -2 42 0 48 12 C 52 20 62 18 60 10 Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function BotanicalFern({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rama de helecho */}
      <path
        d="M15 90 C 25 80 55 45 75 15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Folíolos izquierdos */}
      <path d="M22 82 C 10 85 5 78 8 72 C 12 68 20 76 22 82 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M30 70 C 18 70 12 62 16 57 C 20 53 28 62 30 70 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M38 58 C 26 56 20 48 24 43 C 28 39 36 48 38 58 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M46 46 C 35 42 30 35 34 30 C 38 26 44 36 46 46 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M55 34 C 45 28 42 22 45 18 C 48 14 53 24 55 34 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M64 23 C 56 16 54 11 57 8 C 60 5 63 15 64 23 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />

      {/* Folíolos derechos */}
      <path d="M26 76 C 38 78 44 70 41 64 C 38 60 30 68 26 76 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M34 64 C 46 64 52 56 49 50 C 46 46 38 54 34 64 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M42 52 C 54 50 60 42 57 36 C 54 32 46 42 42 52 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M50 40 C 61 36 66 28 63 23 C 60 19 53 29 50 40 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M59 28 C 69 22 72 15 69 11 C 66 8 61 18 59 28 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
      <path d="M68 17 C 77 10 79 4 76 1 C 73 -1 70 8 68 17 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />

      {/* Folíolo terminal */}
      <path d="M75 15 C 80 8 82 2 78 0 C 74 -2 72 6 75 15 Z" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

function HomeHeroSection(): React.ReactNode {
  return (
    <section className="relative overflow-hidden bg-[#fcfbfa]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#fcfbfa_50%,#f7f2ed_100%)]" />
      <BotanicalMonstera className="absolute left-[-8%] top-[10%] w-[32rem] h-[32rem] text-accent-mint/10 pointer-events-none -rotate-[15deg] hidden lg:block" />
      <div className="absolute inset-x-0 top-0 h-full overflow-hidden opacity-15">
        {heroVisualAccents.map((accent, index) => (
          <HeroAccent key={`${accent.kind}-${index}`} accent={accent} />
        ))}
      </div>

      <div className={`${containerClassName} relative grid gap-12 py-12 md:py-20 xl:min-h-[860px] xl:grid-cols-[450px_600px] xl:items-center xl:justify-center xl:gap-[72px] 2xl:min-h-[1028px] 2xl:gap-[73px]`}>
        <div className="max-w-[460px] space-y-[26px]">
          <p className="font-label text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            AROMAS PARA AMBIENTE Y ROPA
          </p>

          <div className="space-y-1 text-primary">
            <h1 className="font-display text-[3.5rem] font-medium leading-none sm:text-[4.5rem]">
              El arte de
            </h1>
            <p className="font-display text-[3.5rem] font-medium italic leading-none text-accent-warm sm:text-[4.5rem]">
              equilibrar
            </p>
            <p className="font-display text-[3.5rem] font-medium leading-none sm:text-[4.5rem]">
              tus espacios.
            </p>
          </div>

          <p className="max-w-[460px] text-base leading-[1.6] text-on-surface-variant md:text-lg">
            Aromatizantes para ambientes y ropa, creados para transformar tu día a día con fragancias que acompañan, calman y equilibran tu vida.
          </p>

          <div className="pt-1">
            <Link className={primaryLinkClassName} href="/tienda">
              EXPLORAR AROMAS
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[600px] justify-center">
          <div
            className="relative h-[32rem] w-full overflow-hidden bg-accent-cream shadow-[0_24px_70px_rgba(23,54,46,0.12)] sm:h-[42rem] xl:h-[720px] 2xl:h-[920px]"
            style={{ borderRadius: "11.25rem 0 11.25rem 0" }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(252,251,250,0.03) 0%, rgba(23,54,46,0.1) 100%), url('https://images.unsplash.com/photo-1635870224948-01dd421f1cb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeBenefitsSection(): React.ReactNode {
  return (
    <section className="bg-accent-mint/85">
      <div className={`${containerClassName} py-5`}>
        <div className="grid gap-4 rounded-[2rem] bg-accent-mint/30 px-5 py-4 md:grid-cols-3 md:items-center md:gap-0 md:px-8">
          {homeBenefits.map((benefit, index) => (
            <div
              key={benefit.label}
              className="flex items-center justify-center gap-3 text-center text-primary md:justify-center"
            >
              {renderBenefitIcon(benefit.icon)}
              <p className="text-xs font-bold tracking-[0.18em] md:text-sm">
                {benefit.label}
              </p>
              {index < homeBenefits.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="ml-2 hidden h-6 w-px bg-primary/20 md:block"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeEntrepreneurSection(): React.ReactNode {
  return (
    <section className="relative overflow-hidden bg-[#fcfbfa] py-12 md:py-20">
      <BotanicalEucalyptus className="absolute right-[-8%] top-[10%] w-[30rem] h-[30rem] text-accent-warm/10 pointer-events-none rotate-[20deg] hidden lg:block" />
      <div className={`${containerClassName}`}>
        <div className="overflow-hidden bg-[#fcfbfa] shadow-[0_24px_64px_rgba(23,54,46,0.08)] lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.45fr)]">
          <div className="relative min-h-[22rem] bg-[#f8f2ea] lg:min-h-[38rem]">
            <div
              className="absolute inset-x-5 inset-y-5 bg-cover bg-center shadow-[0_18px_45px_rgba(23,54,46,0.12)]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.02) 0%, rgba(23,54,46,0.16) 100%), url('https://images.unsplash.com/photo-1771245780946-5952b9f9e7f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
                borderRadius: "7rem 0 7rem 0",
              }}
            />
          </div>

          <div className="flex flex-col justify-center gap-10 px-6 py-10 md:px-10 md:py-14 lg:px-16 lg:py-16 xl:px-20">
            <div className="space-y-3">
              <p className="text-sm font-bold tracking-[0.18em] text-accent-warm uppercase">
                Empezá tu propio negocio
              </p>
              <h2 className="font-display text-5xl leading-tight font-medium text-primary md:text-6xl">
                Convertite en revendedor
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-on-surface-variant/80 md:text-xl">
                Empezá a vender productos que inspiran bienestar, con beneficios pensados para
                que puedas crecer a tu ritmo.
              </p>
            </div>

            <div className="space-y-6">
              {resellerBenefits.map((benefit) => (
                <div key={benefit.title} className="flex gap-4">
                  <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-mint text-primary">
                    <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold tracking-[0.12em] text-primary uppercase">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-base leading-7 text-on-surface-variant">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}

              <Link className={primaryLinkClassName} href="/login?for=reseller">
                QUIERO SER REVENDEDOR
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryTile({ title, href, imageUrl, minHeight }: { title: string; href: string; imageUrl: string; minHeight: string }): React.ReactNode {
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-[1.9rem] shadow-[0_22px_45px_rgba(23,54,46,0.1)]"
      style={{ minHeight }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(23,54,46,0.08) 0%, rgba(23,54,46,0.48) 100%), url('${imageUrl}')`,
        }}
      />
      <div className="relative flex h-full items-start p-6 md:p-8">
        <p className="text-xl font-bold tracking-[0.16em] text-white md:text-2xl">
          {title}
        </p>
      </div>
    </Link>
  );
}

function HomeCategoriesSection(): React.ReactNode {
  const [mainCategory, wideCategory, firstSmallCategory, secondSmallCategory] = categoryTiles;

  return (
    <section className="bg-accent-cream py-14 md:py-20">
      <div className={`${containerClassName} space-y-10`}>
        <div className="space-y-2 text-center">
          <p className="text-sm font-bold tracking-[0.18em] text-accent-warm uppercase">
            DESCUBRÍ NUESTRAS LÍNEAS
          </p>
          <h2 className="font-display text-4xl italic text-primary md:text-[2.9rem]">
            Rituales de bienestar
          </h2>
          <p className="mx-auto max-w-2xl text-base text-on-surface-variant/80 md:text-lg">
            Explorá nuestras líneas y encontrá tu calma ideal.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <CategoryTile
            title={mainCategory.title}
            href={mainCategory.href}
            imageUrl={mainCategory.imageUrl}
            minHeight="26rem"
          />

          <div className="grid gap-6">
            <CategoryTile
              title={wideCategory.title}
              href={wideCategory.href}
              imageUrl={wideCategory.imageUrl}
              minHeight="13.75rem"
            />

            <div className="grid gap-6 md:grid-cols-2">
              <CategoryTile
                title={firstSmallCategory.title}
                href={firstSmallCategory.href}
                imageUrl={firstSmallCategory.imageUrl}
                minHeight="16.5rem"
              />
              <CategoryTile
                title={secondSmallCategory.title}
                href={secondSmallCategory.href}
                imageUrl={secondSmallCategory.imageUrl}
                minHeight="16.5rem"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeEssenceSection(): React.ReactNode {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ebe2d9_0%,#f3ede8_50%,#fcfbfa_100%)] py-14 md:py-20">
      <BotanicalFern className="absolute left-[-6%] bottom-[10%] w-[26rem] h-[26rem] text-accent-mint/12 pointer-events-none -rotate-[25deg] hidden lg:block" />
      <div className={`${containerClassName} grid gap-12 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)] xl:items-center xl:gap-16`}>
        <div className="space-y-6">
          <p className="text-sm font-bold tracking-[0.18em] text-accent-warm uppercase">
            ENCONTRÁ TU PROPIO EQUILIBRIO
          </p>
          <h2 className="font-display text-5xl italic leading-tight text-primary md:text-7xl">
            Nuestra esencia.
          </h2>
          <p className="max-w-xl text-lg leading-8 text-on-surface-variant md:text-xl">
            Creemos en el poder de los aromas y los detalles para transformar tu espacio en un refugio de paz.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link className={primaryLinkClassName} href="/nosotros">
              Conocenos
            </Link>
            <Link
              className={secondaryLinkClassName}
              href="https://instagram.com/equilibrame.ar"
              target="_blank"
              rel="noreferrer"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Seguinos en Instagram
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="grid gap-3 sm:grid-cols-2">
            {essencePhotos.map((photo) => (
              <div
                key={photo.alt}
                aria-label={photo.alt}
                className="h-52 rounded-[1rem] bg-cover bg-center shadow-[0_18px_32px_rgba(23,54,46,0.08)] sm:h-60 lg:h-72"
                style={{ backgroundImage: `url('${photo.imageUrl}')` }}
              />
            ))}
          </div>

          <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-pill bg-white/70 px-4 py-2 text-xs font-bold text-primary shadow-[0_10px_22px_rgba(23,54,46,0.12)] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            @equilibrame.ar
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePageView(): React.ReactNode {
  return (
    <div className="overflow-x-hidden">
      <HomeHeroSection />
      <HomeBenefitsSection />
      <HomeEntrepreneurSection />
      <HomeFeaturedProductsSection />
      <HomeCategoriesSection />
      <HomeEssenceSection />
    </div>
  );
}
