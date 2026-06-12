import Link from "next/link";
import { AuthTemplate } from "@/components/auth/templates/auth-template";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(161,211,199,0.3),_transparent_42%),linear-gradient(180deg,_#faf9f5_0%,_#efeeea_100%)] px-5 py-10 md:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl flex-col justify-center gap-10 lg:flex-row lg:items-center">
        <section className="max-w-xl space-y-6">
          <Link
            href="/"
            className="inline-flex rounded-full border border-primary/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary backdrop-blur"
          >
            Equli
          </Link>
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Luminous Serenity
            </p>
            <h1 className="font-display text-5xl leading-tight text-on-surface md:text-6xl">
              Autenticación simple, segura y sin bloat.
            </h1>
            <p className="max-w-lg text-base leading-7 text-on-surface-variant md:text-lg">
              Access token en memoria, refresh por cookie httpOnly y páginas livianas
              con App Router. EXACTAMENTE donde tiene que vivir cada cosa.
            </p>
          </div>
        </section>

        <section className="w-full">
          <AuthTemplate>{children}</AuthTemplate>
        </section>
      </div>
    </main>
  );
}
