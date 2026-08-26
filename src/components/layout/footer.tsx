import Image from "next/image";
import Link from "next/link";
import { AtSign } from "lucide-react";
import {
  footerBusinessLinks,
  footerLegalLinks,
  footerShopLinks,
} from "@/types/navigation";

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-6 py-12 md:px-20 md:pb-10 md:pt-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.75fr_0.75fr_1.4fr] md:justify-between">
          <div className="flex max-w-[360px] flex-col gap-5">
            <Link href="/" className="inline-block self-start cursor-pointer">
              <Image
                src="/Logo Horizontal.svg"
                alt="Equilíbrame"
                width={220}
                height={40}
                className="h-8 w-auto object-contain brightness-0 invert transition-transform duration-300 hover:scale-[1.02]"
              />
            </Link>
            <p className="text-sm leading-6 text-accent-mint/80">
              El arte de equilibrar tus espacios. Aromas que acompañan, calman y transforman.
            </p>
            <a
              href="https://instagram.com/equilibrame.ar"
              className="inline-flex items-center gap-3 text-sm text-accent-mint/70 transition hover:text-accent-mint"
            >
              <AtSign className="h-5 w-5" />
              @equilibrame.ar
            </a>
          </div>

          <FooterColumn title="Navegación" links={footerShopLinks} />
          <FooterColumn title="Categorías" links={footerBusinessLinks} />

          <div className="flex max-w-[360px] flex-col gap-4">
            <h2 className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-mint">
              Newsletter
            </h2>
            <p className="text-sm leading-6 text-white/80">
              Recibí novedades, lanzamientos y tips de bienestar.
            </p>
            <form className="flex" action="#">
              <label className="sr-only" htmlFor="footer-email">
                Tu email
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Tu email"
                className="min-w-0 flex-1 rounded-l-lg bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-accent-mint/45 focus:ring-1 focus:ring-accent-mint"
              />
              <button
                type="submit"
                className="rounded-r-lg bg-accent-mint px-5 font-label text-xs font-bold uppercase tracking-[0.12em] text-primary"
              >
                Enviar
              </button>
            </form>
            <p className="text-xs italic text-accent-mint/40">Sin spam. Solo lo bueno.</p>
          </div>
        </div>

        <div className="h-px w-full bg-accent-mint/15" />

        <div className="flex flex-col gap-4 text-xs text-accent-mint/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Equilíbrame. Todos los derechos reservados.</p>
          <div className="flex flex-wrap gap-5">
            {footerLegalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-accent-mint">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; name: string }>;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-mint">
        {title}
      </h2>
      <ul className="flex flex-col gap-3 text-sm text-white/80">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="transition hover:text-accent-mint">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
