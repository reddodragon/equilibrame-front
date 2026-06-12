"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { useCartCount } from "@/hooks/use-cart-count";
import { useScrollState } from "@/hooks/use-scroll-state";
import { publicNavLinks } from "@/types/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  const cartItemCount = useCartCount();
  const isScrolled = useScrollState();

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-surface/80 backdrop-blur-md border-surface-container shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-[var(--spacing-container)] mx-auto flex h-20 items-center justify-between px-5 md:px-16">
        {/* Logo */}
        <Link href="/" className="font-display text-3xl font-semibold tracking-wider text-primary">
          Equli
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {publicNavLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-body text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary border-b-2 border-primary pb-1" : "text-on-surface-variant"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <Button variant="text" className="p-2 text-on-surface-variant" aria-label="Buscar">
            <Search className="h-5 w-5" />
          </Button>
          
          <Link href="/login" className="p-2 text-on-surface-variant hover:text-primary transition-colors" aria-label="Mi cuenta">
            <User className="h-5 w-5" />
          </Link>
          
          <Link href="/cart" className="p-2 text-on-surface-variant hover:text-primary transition-colors relative" aria-label="Carrito de compras">
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-warm text-[10px] font-bold text-white">
              {cartItemCount}
            </span>
          </Link>

          {/* Mobile menu trigger */}
          <Button
            variant="text"
            className="p-2 text-on-surface-variant md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Abrir menú"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      <MobileMenu
        isOpen={isOpen}
        pathname={pathname}
        links={publicNavLinks}
        onNavigate={() => setIsOpen(false)}
      />
    </header>
  );
}
