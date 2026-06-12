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
    <div className="fixed inset-x-0 top-20 z-40 bg-surface border-b border-surface-container px-6 py-8 md:hidden shadow-lg animate-in slide-in-from-top duration-200">
      <nav className="flex flex-col gap-6">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onNavigate}
              className={cn(
                "font-body text-lg font-medium transition-colors hover:text-primary",
                isActive ? "text-primary" : "text-on-surface-variant"
              )}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
