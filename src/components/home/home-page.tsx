import Link from "next/link";
import { ArrowRight, Heart, RefreshCw, ShieldCheck, Sparkles, Truck } from "lucide-react";
import {
  categoryTiles,
  entrepreneurPaths,
  essencePhotos,
  featuredProducts,
  heroVisualAccents,
  homeBenefits,
  type HomeBenefit,
  type HomeHeroVisualAccent,
} from "@/components/home/home-content";

const containerClassName = "mx-auto w-full max-w-[1280px] px-5 md:px-10 xl:px-0";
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

function HomeHeroSection(): React.ReactNode {
  return (
    <section className="relative overflow-hidden bg-[#fcfbfa]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#fcfbfa_42%,#f6f1ec_100%)]" />
      <div className="absolute inset-x-0 top-0 h-full opacity-20">
        {heroVisualAccents.map((accent, index) => (
          <HeroAccent key={`${accent.kind}-${index}`} accent={accent} />
        ))}
      </div>

      <div className={`${containerClassName} relative grid gap-12 overflow-hidden py-12 md:py-20 xl:grid-cols-[minmax(0,470px)_minmax(0,600px)] xl:items-center xl:gap-16 xl:py-16`}>
        <div className="max-w-xl space-y-7">
          <p className="text-sm font-semibold tracking-[0.22em] text-primary uppercase">
            AROMAS PARA AMBIENTE Y ROPA
          </p>

          <div className="space-y-1 text-primary">
            <h1 className="font-display text-[3.2rem] leading-[0.95] font-medium sm:text-[4.2rem] lg:text-[4.9rem]">
              El arte de
            </h1>
            <p className="font-display text-[3.2rem] leading-[0.95] italic text-accent-warm sm:text-[4.2rem] lg:text-[4.9rem]">
              equilibrar
            </p>
            <p className="font-display text-[3.2rem] leading-[0.95] font-medium sm:text-[4.2rem] lg:text-[4.9rem]">
              tus espacios.
            </p>
          </div>

          <p className="max-w-lg text-base leading-8 text-on-surface-variant md:text-lg">
            Aromatizantes para ambientes y ropa, creados para transformar tu día a día con fragancias que acompañan, calman y equilibran tu vida.
          </p>

          <div className="flex flex-col gap-4 pt-3 sm:flex-row">
            <Link className={primaryLinkClassName} href="/tienda">
              EXPLORAR AROMAS
            </Link>
            <Link className={secondaryLinkClassName} href="/mayoristas">
              COMPRA MAYORISTA
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[34rem] justify-center xl:justify-end">
          <div className="absolute -left-6 top-12 hidden h-28 w-28 rounded-full bg-accent-mint/30 blur-2xl md:block" />
          <div className="absolute -right-6 bottom-20 hidden h-36 w-36 rounded-full bg-accent-cream/80 blur-3xl md:block" />

          <div
            className="relative h-[28rem] w-full overflow-hidden bg-accent-cream shadow-[0_24px_70px_rgba(23,54,46,0.16)] sm:h-[34rem] lg:h-[43rem]"
            style={{ borderRadius: "11rem 0 11rem 0" }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(252,251,250,0.05) 0%, rgba(23,54,46,0.12) 100%), url('https://images.unsplash.com/photo-1635870224948-01dd421f1cb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
              }}
            />
            <div className="absolute inset-x-6 bottom-6 rounded-[1.75rem] border border-white/60 bg-white/78 p-5 backdrop-blur-md sm:inset-x-8 sm:bottom-8 sm:p-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-accent-warm uppercase">
                PERFUME DE AUTOR
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-primary">
                Luminous Serenity
              </h2>
              <p className="mt-3 text-sm leading-6 text-on-surface-variant">
                Notas de sándalo, ámbar y un sutil toque cítrico para vestir la casa con calma.
              </p>
            </div>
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
    <section className="bg-[#fcfbfa] py-12 md:py-20">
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
              <h2 className="font-display text-5xl leading-tight font-medium text-primary md:text-6xl">
                Unite como emprendedor
              </h2>
              <p className="text-lg text-on-surface-variant/80 md:text-2xl">
                Llevá nuestra esencia a nuevos espacios.
              </p>
            </div>

            <div className="space-y-8">
              {entrepreneurPaths.map((path, index) => (
                <div key={path.title} className="space-y-4">
                  <h3 className="text-lg font-bold tracking-[0.18em] text-primary uppercase">
                    {path.title}
                  </h3>
                  <p className="max-w-2xl text-base leading-8 text-on-surface-variant md:text-lg">
                    {path.description}
                  </p>
                  <Link
                    className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-primary transition hover:text-accent-warm"
                    href={path.href}
                  >
                    {path.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  {index < entrepreneurPaths.length - 1 ? (
                    <div className="pt-4">
                      <span className="block h-px w-full bg-accent-cream" aria-hidden="true" />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeFeaturedSection(): React.ReactNode {
  return (
    <section className="bg-primary py-14 text-on-primary md:py-20">
      <div className={`${containerClassName} space-y-10`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-bold tracking-[0.18em] text-accent-mint/80 uppercase">
              SELECCIÓN CURADA
            </p>
            <h2 className="font-display text-5xl italic leading-tight md:text-6xl">
              Nuestras elecciones
            </h2>
            <div className="h-0.5 w-10 bg-accent-warm" aria-hidden="true" />
            <p className="text-sm tracking-[0.08em] text-accent-mint md:text-base">
              Los favoritos para acompañar tus momentos de calma.
            </p>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent-mint text-accent-mint">
              ←
            </span>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-mint text-primary">
              →
            </span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 xl:gap-8">
          {featuredProducts.map((product) => (
            <article
              key={product.name}
              className="rounded-[2rem] bg-[#fcfbfa] p-[1.125rem] text-on-surface shadow-[0_22px_45px_rgba(0,0,0,0.08)]"
              style={{ borderTopLeftRadius: "5rem" }}
            >
              <div className="space-y-4">
                <div
                  className="relative h-64 overflow-hidden bg-accent-cream bg-cover bg-center"
                  style={{
                    borderRadius: "5rem 0 5rem 0",
                    backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.18) 100%), url('${product.imageUrl}')`,
                  }}
                >
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#D32F2F] shadow-[0_6px_14px_rgba(0,0,0,0.12)]">
                    <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                </div>

                <div className="space-y-2 px-1">
                  <h3 className="font-display text-[1.75rem] font-medium leading-tight text-primary">
                    {product.name}
                  </h3>
                  <p className="text-sm leading-6 text-on-surface-variant">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 px-1 pb-1">
                  <p className="text-xl font-semibold text-accent-warm">{product.price}</p>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center rounded-pill bg-neutral-100 px-3 py-2 text-sm font-bold text-primary">
                      − 1 +
                    </span>
                    <Link className={primaryLinkClassName} href={product.href}>
                      Ver
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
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
    <section className="bg-[linear-gradient(180deg,#ebe2d9_0%,#f3ede8_50%,#fcfbfa_100%)] py-14 md:py-20">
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
      <HomeFeaturedSection />
      <HomeCategoriesSection />
      <HomeEssenceSection />
    </div>
  );
}
