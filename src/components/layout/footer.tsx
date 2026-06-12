import Link from "next/link";
import {
  footerBusinessLinks,
  footerLegalLinks,
  footerShopLinks,
} from "@/types/navigation";

export function Footer() {
  return (
    <footer className="bg-surface-container border-t border-surface-container-low text-on-surface">
      <div className="max-w-[var(--spacing-container)] mx-auto px-5 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <span className="font-display text-2xl font-semibold tracking-wider text-primary">
              Equli
            </span>
            <p className="font-body text-sm text-on-surface-variant max-w-xs">
              Armonía y bienestar en cada fragancia. Experiencias olfativas únicas diseñadas para acompañar tu día a día.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider text-primary uppercase mb-4">
              Tienda
            </h4>
            <ul className="flex flex-col gap-2 font-body text-sm text-on-surface-variant">
              {footerShopLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider text-primary uppercase mb-4">
              Negocio
            </h4>
            <ul className="flex flex-col gap-2 font-body text-sm text-on-surface-variant">
              {footerBusinessLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-sm font-semibold tracking-wider text-primary uppercase mb-4">
              Contacto
            </h4>
            <p className="font-body text-sm text-on-surface-variant mb-2">
              Soporte: info@equli.com
            </p>
            <p className="font-body text-sm text-on-surface-variant">
              Buenos Aires, Argentina
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-surface-container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-on-surface-variant">
            &copy; {new Date().getFullYear()} Equli. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 font-body text-xs text-on-surface-variant">
            {footerLegalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary transition-colors">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
