"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { NavigationLink } from "@/types/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  links: NavigationLink[];
  onNavigate: () => void;
}

export function MobileMenu({
  isOpen,
  pathname,
  links,
  onNavigate,
}: MobileMenuProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 top-[76px] z-40 border-b border-surface-container bg-surface px-6 py-8 shadow-lg md:hidden">
      <nav className="flex flex-col gap-5" aria-label="Navegación móvil">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "font-label text-sm font-bold uppercase tracking-[0.18em] transition-colors",
              pathname === link.href ? "text-accent-warm" : "text-primary"
            )}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/login"
          onClick={onNavigate}
          className="border-t border-surface-container pt-5 font-label text-sm font-bold uppercase tracking-[0.18em] text-primary"
        >
          Mi cuenta
        </Link>
      </nav>
    </div>
  );
}
