"use client";

import * as React from "react";
import Link from "next/link";
import { BadgeCheck, PackageCheck, Percent, Shapes, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import type { AuthUser } from "@/types/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Componentes decorativos de naturaleza (SVGs)
function BotanicalLeafRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 90C30 80 50 50 50 10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

function BotanicalLeafLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="scale(-1, 1) translate(-100, 0)">
        <path
          d="M10 90C30 80 50 50 50 10"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

const resellerFields = [
  { label: "Nombre y apellido", name: "name", placeholder: "Ej. Sofía Benítez" },
  { label: "WhatsApp", name: "whatsapp", placeholder: "+54 9 11 9876 5432", type: "tel" as const },
  { label: "Localidad / Provincia", name: "location", placeholder: "Ej. Córdoba Capital" },
];

export function hasResellerAccess(user: AuthUser | null): boolean {
  return user?.role === "ENTREPRENEUR" || user?.role === "ADMIN";
}

export function ResellerProgramPage() {
  const { status, user } = useAuth();
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  if (status === "loading") {
    return (
      <div className="flex min-h-[520px] items-center justify-center bg-surface text-primary">
        Validando tu acceso...
      </div>
    );
  }

  // Si ya es revendedor habilitado, mantenemos su dashboard actual de acceso
  if (hasResellerAccess(user)) {
    return (
      <main className="min-h-[620px] bg-surface px-5 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1200px]">
          <div className="rounded-[2.5rem] border border-accent-mint bg-white p-7 shadow-[0_24px_70px_rgba(23,54,46,0.12)] md:p-12">
            <div className="flex flex-col gap-4 border-b border-surface-container pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent-warm">
                  Acceso validado
                </p>
                <h1 className="mt-2 font-display text-5xl text-primary">
                  Tu espacio revendedor
                </h1>
                <p className="mt-3 text-on-surface-variant">
                  Ingresaste como {user?.email}.
                </p>
              </div>
              <BadgeCheck className="h-12 w-12 text-accent-stone" aria-hidden="true" />
            </div>

            <div className="grid gap-5 py-9 md:grid-cols-3">
              {[
                {
                  icon: Percent,
                  title: "Hasta 40% de descuento",
                  description: "Beneficios exclusivos para mejorar tu margen de reventa.",
                },
                {
                  icon: PackageCheck,
                  title: "Combos para empezar",
                  description: "Propuestas seleccionadas para dar tus primeros pasos.",
                },
                {
                  icon: Shapes,
                  title: "Armá tus combos",
                  description: "Elegí los productos que mejor funcionan para tu público.",
                },
              ].map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-3xl bg-[#ebe2d9] p-6 text-primary"
                >
                  <benefit.icon className="h-6 w-6 text-accent-warm" aria-hidden="true" />
                  <h2 className="mt-5 font-display text-2xl">{benefit.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>

            <Link
              href="/tienda"
              className="inline-flex rounded-pill bg-accent-mint px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-primary transition-all duration-200 hover:bg-primary hover:text-white"
            >
              Explorar productos
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Formulario de solicitud de contacto
  const formSection = isSubmitted ? (
    <div className="flex min-h-[380px] flex-col items-center justify-center gap-5 text-center p-8 bg-white rounded-[2rem] border border-surface-container shadow-[0_12px_40px_rgba(23,54,46,0.04)]">
      <BadgeCheck className="h-12 w-12 text-accent-stone" />
      <div className="space-y-2">
        <h3 className="font-display text-2xl font-bold text-primary">¡Solicitud recibida!</h3>
        <p className="text-sm leading-6 text-on-surface-variant">
          Revisaremos tus datos y te contactaremos por WhatsApp a la brevedad para habilitar tu perfil de revendedor.
        </p>
      </div>
      <Button variant="ghost" onClick={() => setIsSubmitted(false)}>
        Volver a intentar
      </Button>
    </div>
  ) : (
    <form
      className="flex flex-col gap-5 p-8 bg-white rounded-[2rem] border border-surface-container shadow-[0_12px_40px_rgba(23,54,46,0.04)] lg:w-full relative z-10"
      onSubmit={(e) => {
        e.preventDefault();
        setIsSubmitted(true);
      }}
    >
      <h3 className="font-display text-2xl font-bold text-primary">Solicitar asesoramiento</h3>
      <p className="text-sm text-on-surface-variant">
        Si preferís que te asesoremos personalmente por WhatsApp antes de crear tu cuenta, completá tus datos:
      </p>

      {resellerFields.map((field) => (
        <label key={field.name} className="flex flex-col gap-2">
          <span className="font-label text-[10px] font-bold uppercase text-accent-stone tracking-wider">
            {field.label}
          </span>
          <Input
            required
            name={field.name}
            type={field.type ?? "text"}
            placeholder={field.placeholder}
            className="h-11 rounded-lg border-surface-container px-4 text-sm focus:border-accent-mint"
          />
        </label>
      ))}

      <Button
        type="submit"
        className="h-12 w-full bg-accent-mint font-label text-xs font-bold uppercase tracking-[0.16em] text-primary hover:bg-primary hover:text-white transition-colors duration-200"
      >
        Enviar solicitud
      </Button>
    </form>
  );

  // Panel de llamadas a la acción de registro
  const registerCtaPanel = (
    <div className="flex flex-col justify-between h-full p-8 bg-gradient-to-br from-primary to-[#132d26] rounded-[2rem] text-white relative overflow-hidden shadow-[0_20px_50px_rgba(23,54,46,0.15)]">
      {/* Detalle botánico flotando de fondo */}
      <BotanicalLeafLeft className="absolute -left-10 -bottom-10 w-48 h-48 text-accent-mint/10 pointer-events-none" />

      <div className="space-y-4 relative z-10">
        <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent-mint">
          ¿Listo para empezar?
        </p>
        <h3 className="font-display text-3xl md:text-4xl font-medium leading-tight">
          Registrate ahora y activá tus beneficios
        </h3>
        <p className="text-base leading-relaxed text-white/80">
          Creá tu cuenta de revendedor hoy mismo. Es rápido, sencillo y te da acceso inmediato a nuestro catálogo y precios mayoristas con descuento una vez aprobado tu perfil.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 relative z-10">
        <Link
          href="/register?for=reseller"
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent-mint px-6 py-4 text-center text-sm font-semibold tracking-[0.16em] text-primary transition hover:bg-white hover:text-primary shadow-sm"
        >
          CREAR MI CUENTA
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <div className="flex items-center justify-center gap-2 text-sm text-white/75">
          <span>¿Ya tenés una cuenta en Equlíbrame?</span>
          <Link href="/login?for=reseller" className="font-bold underline text-white hover:text-accent-mint transition-colors">
            Ingresar
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#fcfbfa] overflow-hidden relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-surface-container py-16 md:py-24 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#ffffff_0%,#fcfbfa_50%,#f3ece4_100%)] opacity-70" />

        {/* Hojas botánicas grandes flotando en el fondo */}
        <BotanicalLeafRight className="absolute right-[-10%] top-[5%] w-[32rem] h-[32rem] text-accent-mint/15 opacity-60 pointer-events-none rotate-[20deg]" />
        <BotanicalLeafLeft className="absolute left-[-5%] bottom-[5%] w-[24rem] h-[24rem] text-accent-warm/15 opacity-40 pointer-events-none -rotate-[15deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 relative z-10 grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center lg:gap-20">
          <div className="space-y-6 max-w-[640px]">
            <div>
              <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#f8f2ea] px-4 py-2 rounded-full inline-block shadow-sm">
                Unite a nuestra red
              </span>
            </div>
            <h1 className="font-display text-5xl font-medium leading-[1.12] text-primary sm:text-6xl lg:text-[4.25rem]">
              Programa de <br />
              <span className="italic font-medium text-accent-warm relative">
                Revendedores
                <span className="absolute -bottom-2 left-0 right-0 h-1 bg-accent-mint rounded-full opacity-40" />
              </span>
            </h1>
            <p className="text-lg leading-[1.7] text-on-surface-variant/90 md:text-xl">
              Emprendé con libertad y el respaldo de una marca premium. Ofrecé aromas y productos de bienestar diseñados para armonizar cualquier espacio, con márgenes altamente competitivos y soporte continuo.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Link
                href="/register?for=reseller"
                className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent-mint px-7 py-4 text-center text-sm font-semibold tracking-[0.16em] text-primary transition-all hover:bg-primary hover:text-white shadow-[0_10px_25px_rgba(23,54,46,0.08)] hover:-translate-y-0.5 duration-200"
              >
                SÚMATE COMO REVENDEDOR
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#contacto-revendedores"
                className="inline-flex items-center justify-center gap-2 rounded-pill border-2 border-primary bg-white/40 backdrop-blur-sm px-7 py-4 text-center text-sm font-semibold tracking-[0.08em] text-primary transition hover:bg-primary hover:text-white duration-200"
              >
                SOLICITAR ASESORAMIENTO
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            {/* Pequeña chispa/figura natural de acento */}
            <span className="absolute -top-6 -right-6 text-[3rem] text-accent-warm opacity-60 animate-pulse">✦</span>

            <div
              className="relative h-[26rem] sm:h-[32rem] w-full overflow-hidden bg-accent-cream shadow-[0_30px_80px_rgba(23,54,46,0.18)] border-4 border-white"
              style={{ borderRadius: "8rem 0 8rem 0" }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(252,251,250,0.01) 0%, rgba(23,54,46,0.12) 100%), url('https://images.unsplash.com/photo-1771245780946-5952b9f9e7f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid Section */}
      <section className="bg-gradient-to-b from-[#f3ece4]/40 via-[#ebe2d9]/60 to-[#fcfbfa] py-20 md:py-28 relative">
        {/* Detalle botánico flotando de fondo */}
        <BotanicalLeafLeft className="absolute left-[-8%] top-[25%] w-[28rem] h-[28rem] text-accent-stone/10 pointer-events-none rotate-[45deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 space-y-16 relative z-10">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#fcfbfa] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Beneficios Exclusivos
            </span>
            <h2 className="font-display text-4xl italic text-primary md:text-[3rem] leading-tight">
              ¿Por qué elegir Equlíbrame?
            </h2>
            <p className="text-base text-on-surface-variant/80 md:text-lg max-w-xl mx-auto">
              Diseñamos nuestro programa para que puedas crecer a tu ritmo, con herramientas reales de venta y soporte constante.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pt-4">
            {[
              {
                icon: Percent,
                title: "Hasta 40% de descuento",
                description: "Accedé a una lista de precios mayoristas diferenciados con márgenes muy competitivos para potenciar tu ganancia.",
                color: "border-accent-mint/50",
              },
              {
                icon: PackageCheck,
                title: "Combos de inicio listos",
                description: "Seleccionamos sets iniciales con las fragancias de mayor rotación para asegurar una venta rápida y recuperar tu inversión.",
                color: "border-accent-warm/30",
              },
              {
                icon: Shapes,
                title: "Pedidos a tu medida",
                description: "Sin compras mínimas mensuales obligatorias. Elegí libremente los aromas y productos que mejor se adapten a tu zona.",
                color: "border-accent-stone/40",
              },
              {
                icon: BadgeCheck,
                title: "Soporte y marketing",
                description: "Te damos acceso a fotos profesionales para redes, catálogo digital actualizable y asesoramiento uno a uno por WhatsApp.",
                color: "border-accent-mint/50",
              },
            ].map((benefit) => (
              <article
                key={benefit.title}
                className={`rounded-[2.25rem] border ${benefit.color} bg-gradient-to-br from-white to-[#fdfcfb] p-8 text-primary shadow-[0_12px_35px_rgba(23,54,46,0.02)] hover:shadow-[0_24px_55px_rgba(210,125,45,0.07)] hover:border-accent-warm/50 transition-all duration-300 flex flex-col justify-between`}
              >
                <div className="space-y-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-mint text-[#132d26] shadow-sm">
                    <benefit.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="font-label text-sm font-bold tracking-[0.12em] text-primary uppercase">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works (Steps) Section */}
      <section className="bg-[#fcfbfa] py-20 md:py-28 border-b border-surface-container relative">
        {/* Detalle botánico flotando de fondo */}
        <BotanicalLeafRight className="absolute right-[-6%] bottom-[10%] w-[24rem] h-[24rem] text-accent-mint/10 pointer-events-none -rotate-[35deg]" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 space-y-16 relative z-10">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-warm bg-[#f8f2ea] px-3.5 py-1.5 rounded-full inline-block shadow-sm">
              Paso a Paso
            </span>
            <h2 className="font-display text-4xl italic text-primary md:text-[3rem] leading-tight">
              Cómo empezar tu negocio
            </h2>
            <p className="text-base text-on-surface-variant/80 md:text-lg max-w-xl mx-auto">
              Convertirte en revendedor oficial es simple. Seguí estos tres pasos para comenzar.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 relative">
            {[
              {
                step: "01",
                title: "Creá tu cuenta",
                description: "Registrate en la plataforma ingresando tus datos en el formulario de registro rápido.",
              },
              {
                step: "02",
                title: "Completá la solicitud",
                description: "Una vez registrado, envianos tu solicitud de contacto para que verifiquemos tu perfil de revendedor.",
              },
              {
                step: "03",
                title: "¡Empezá a comprar!",
                description: "Con tu perfil aprobado por WhatsApp, vas a ver los precios con descuento directamente en la tienda online.",
              },
            ].map((step) => (
              <div key={step.step} className="relative flex flex-col gap-5 p-8 bg-[#fdfcfb] rounded-[2rem] border border-surface-container shadow-[0_8px_30px_rgba(23,54,46,0.02)]">
                <span className="font-display text-6xl font-bold bg-gradient-to-br from-accent-warm to-[#f4ede4] bg-clip-text text-transparent">
                  {step.step}
                </span>
                <h3 className="font-display text-2xl font-medium text-primary">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Action (Registration + Contact Form) */}
      <section id="contacto-revendedores" className="bg-gradient-to-br from-[#ebe2d9]/80 via-[#f4ede4] to-[#ebdccf] py-20 md:py-28 relative">
        <BotanicalLeafLeft className="absolute left-[-10%] bottom-[-5%] w-[30rem] h-[30rem] text-accent-stone/15 opacity-40 pointer-events-none" />

        <div className="mx-auto w-full max-w-[1504px] px-5 md:px-10 xl:px-0 relative z-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch">
            {registerCtaPanel}
            {formSection}
          </div>
        </div>
      </section>
    </main>
  );
}
