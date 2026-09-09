"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { useCartCount } from "@/hooks/use-cart-count";
import { useCartStore } from "@/stores/cart-store";
import { SidebarMenu } from "@/components/layout/sidebar-menu";
import { useAuth } from "@/hooks/use-auth";

const desktopLinks = [
  { href: "/tienda", name: "Productos" },
  { href: "/novedades", name: "Novedades" },
  { href: "/nosotros", name: "Nosotros" },
  { href: "/revendedores", name: "Sumate" },
];

export function Navbar() {
  const { user } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const cartItemCount = useCartCount();
  const setIsOpenStore = useCartStore((state) => state.setIsOpen);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-surface-container bg-surface/95 backdrop-blur-md">
      <div className="relative mx-auto flex h-[76px] w-full max-w-[1920px] items-center justify-between px-5 md:px-14">
        <div className="hidden flex-1 items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 text-accent-warm hover:text-primary transition-colors font-label text-[11px] font-bold uppercase tracking-[0.2em] cursor-pointer animate-fade-in"
            aria-label="Abrir menú de categorías y navegación"
          >
            <Menu className="h-4.5 w-4.5" />
            Menú
          </button>

          <span className="h-4 w-px bg-surface-container/80" />

          <nav className="flex items-center gap-8" aria-label="Navegación principal">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-accent-warm transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          href="/"
          className="md:absolute md:left-1/2 md:-translate-x-1/2 flex items-center justify-center cursor-pointer"
        >
          <Image
            src="/Logo Horizontal.svg"
            alt="Equilíbrame"
            width={220}
            height={40}
            className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
        </Link>

        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          {user?.isActive && user.role === "ADMIN" && (
            <Link href="/admin" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-primary underline underline-offset-4">
              Panel
            </Link>
          )}
          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center text-on-surface transition-colors hover:text-accent-warm md:inline-flex"
            aria-label="Buscar"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            href="/login"
            className="hidden h-10 w-10 items-center justify-center text-on-surface transition-colors hover:text-accent-warm md:inline-flex"
            aria-label="Mi cuenta"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpenStore(true)}
            className="relative inline-flex h-10 w-10 items-center justify-center text-on-surface transition-colors hover:text-accent-warm"
            aria-label="Carrito de compras"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartItemCount > 0 ? (
              <span className="absolute right-0 top-0 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#d32f2f] px-1 font-label text-[10px] font-bold text-white">
                {cartItemCount}
              </span>
            ) : null}
          </button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-on-surface md:hidden cursor-pointer"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      <SidebarMenu
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </header>
  );
}
