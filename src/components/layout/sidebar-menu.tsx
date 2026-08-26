"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ChevronRight, User } from "lucide-react";
import { useCategories } from "@/hooks/use-catalog";

// Detalle botánico decorativo para el pie del sidebar
function SidebarBotanicalDecor({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-30 50 50)">
        <path
          d="M10 90C30 80 50 50 50 10"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <path
          d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <path
          d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <path
          d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <path
          d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
          fill="currentColor"
          fillOpacity="0.04"
          stroke="currentColor"
          strokeWidth="0.6"
        />
      </g>
    </svg>
  );
}

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SidebarMenu({ isOpen, onClose }: SidebarMenuProps) {
  const pathname = usePathname();
  const categoriesQuery = useCategories();

  // Bloquear el scroll del body de la página mientras el sidebar está abierto
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const productCategories = categoriesQuery.data ?? [];

  const appLinks = [
    { href: "/tienda", name: "Ver toda la tienda" },
    { href: "/nosotros", name: "Nuestra Historia" },
    { href: "/revendedores", name: "Sumate (Revendedores)" },
    { href: "/novedades", name: "Novedades y Ferias" },
  ];

  return (
    <>
      {/* Backdrop / Overlay oscuro con difuminado */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/25 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Panel Desplizable Lateral */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-full max-w-[360px] flex-col border-r border-surface-container bg-[#fcfbfa] shadow-2xl transition-all duration-300 ease-out ${
          isOpen
            ? "translate-x-0 visible opacity-100"
            : "-translate-x-full invisible opacity-0"
        }`}
      >
        {/* Cabecera del Sidebar */}
        <div className="flex items-center justify-between border-b border-surface-container/60 px-6 py-5">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center justify-center cursor-pointer"
          >
            <Image
              src="/Logo Horizontal.svg"
              alt="Equilíbrame"
              width={220}
              height={40}
              className="h-6 w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
            />
          </Link>
          <button
            onClick={onClose}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-container/80 text-primary hover:bg-[#f4ede4]/40 active:scale-95 transition-all"
            aria-label="Cerrar menú"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Contenido (Scrollable sin barra de scroll visible) */}
        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-9 relative [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {/* Elemento botánico flotando de fondo */}
          <SidebarBotanicalDecor className="absolute right-[-10%] bottom-0 w-64 h-64 text-accent-mint/15 pointer-events-none select-none" />

          {/* Sección 1: Categorías de productos */}
          <div className="space-y-4 relative z-10">
            <h3 className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-accent-stone">
              Nuestras Líneas
            </h3>
            <nav className="flex flex-col gap-1">
              {categoriesQuery.isPending ? (
                <p className="px-4 py-3 text-xs text-on-surface-variant">
                  Cargando líneas...
                </p>
              ) : null}
              {productCategories.map((cat) => {
                const href = `/tienda?category=${cat.slug}`;

                return (
                  <Link
                    key={cat.slug}
                    href={href}
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all text-on-surface-variant hover:bg-[#f4ede4]/40 hover:text-primary"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-150 bg-accent-stone/40" />
                      {cat.name}
                    </span>
                    <ChevronRight className="h-4 w-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-accent-warm" />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Sección 2: Secciones principales */}
          <div className="space-y-4 relative z-10">
            <h3 className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-accent-stone">
              Secciones
            </h3>
            <nav className="flex flex-col gap-1.5">
              {appLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={`font-display text-lg tracking-wide transition-colors ${
                      isActive ? "text-accent-warm font-semibold italic" : "text-primary hover:text-accent-warm"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Pie del Sidebar: Cuenta del Usuario */}
        <div className="border-t border-surface-container/60 bg-[#f4ede4]/20 p-6 relative z-10">
          <Link
            href="/login"
            onClick={onClose}
            className="flex items-center justify-center gap-2.5 rounded-pill bg-[#17362e] px-5 py-3.5 text-center text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-accent-stone active:scale-98 transition-all shadow-sm"
          >
            <User className="h-4 w-4" />
            Mi Cuenta / Ingresar
          </Link>
        </div>
      </aside>
    </>
  );
}
