"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Sparkles, BookOpen, Leaf, Truck } from "lucide-react";

interface ProductInfoAccordionProps {
  notes?: {
    top: string;
    heart: string;
    base: string;
  };
  usageInstructions?: string;
  ritual?: string;
}

export function ProductInfoAccordion({
  notes,
  usageInstructions,
  ritual,
}: ProductInfoAccordionProps) {
  const [openSection, setOpenSection] = React.useState<string | null>(notes ? "notes" : "usage");

  const toggleSection = (section: string) => {
    if (openSection === section) return;
    setOpenSection(section);
  };

  const sections = [
    ...(notes
      ? [
          {
            id: "notes",
            title: "Pirámide Olfativa",
            icon: Sparkles,
            content: (
              <ul className="space-y-2.5 text-sm leading-relaxed text-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent-warm min-w-[70px]">Salida:</span>
                  <span>{notes.top}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent-warm min-w-[70px]">Corazón:</span>
                  <span>{notes.heart}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-accent-warm min-w-[70px]">Fondo:</span>
                  <span>{notes.base}</span>
                </li>
              </ul>
            ),
          },
        ]
      : []),
    ...(usageInstructions
      ? [
          {
            id: "usage",
            title: "Modo de Uso",
            icon: BookOpen,
            content: (
              <p className="text-sm leading-relaxed text-on-surface-variant">
                {usageInstructions}
              </p>
            ),
          },
        ]
      : []),
    ...(ritual
      ? [
          {
            id: "ritual",
            title: "Ritual Recomendado",
            icon: Leaf,
            content: (
              <p className="text-sm leading-relaxed text-on-surface-variant italic">
                {ritual}
              </p>
            ),
          },
        ]
      : []),
    {
      id: "shipping",
      title: "Envíos y Retiros",
      icon: Truck,
      content: (
        <div className="space-y-2 text-sm leading-relaxed text-on-surface-variant">
          <p>
            📦 <strong className="font-semibold text-primary">Envío gratis</strong> a todo el país en compras superiores a $50.000.
          </p>
          <p>
            🛵 <strong className="font-semibold text-primary">CABA y GBA</strong>: Entregas en 24-48 horas hábiles.
          </p>
          <p>
            🏪 <strong className="font-semibold text-primary">Retiro en ferias</strong>: Retirá en una de nuestras ferias, revisá{" "}
            <Link href="/novedades" className="underline font-bold text-primary hover:text-accent-warm transition-colors">
              /novedades
            </Link>
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-8 border border-surface-container/80 rounded-2xl bg-white overflow-hidden shadow-[0_4px_20px_rgba(23,54,46,0.02)] h-[380px]">
      {sections.map((section) => {
        const isOpen = openSection === section.id;
        const Icon = section.icon;

        return (
          <div
            key={section.id}
            className={`border-b border-surface-container/60 last:border-b-0 transition-colors duration-150 ${
              isOpen ? "bg-[#fcfbfa]" : "bg-white hover:bg-[#fcfbfa]/50"
            }`}
          >
            <button
              onClick={() => toggleSection(section.id)}
              type="button"
              className="flex w-full items-center justify-between px-6 py-4.5 text-left font-label text-xs font-bold uppercase tracking-[0.14em] text-primary"
              aria-expanded={isOpen}
            >
              <span className="flex items-center gap-3">
                <Icon className={`h-4.5 w-4.5 transition-colors duration-200 ${isOpen ? "text-accent-warm" : "text-accent-stone"}`} />
                {section.title}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-accent-stone transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-180 text-accent-warm" : ""
                }`}
              />
            </button>

            {/* Contenido colapsable */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[300px] opacity-100 py-5 px-6 border-t border-surface-container/40" : "max-h-0 opacity-0"
              }`}
            >
              {section.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
