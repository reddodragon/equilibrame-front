"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProductCarouselProps {
  images: string[];
  name: string;
}

export function ProductCarousel({ images, name }: ProductCarouselProps) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handlePrev = React.useCallback(() => {
    setActiveIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const handleNext = React.useCallback(() => {
    setActiveIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const showNavigation = images.length > 1;

  // Manejar eventos de teclado para accesibilidad del modal
  React.useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
      if (e.key === "ArrowLeft" && showNavigation) handlePrev();
      if (e.key === "ArrowRight" && showNavigation) handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, isModalOpen, showNavigation]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-5 w-full max-w-[500px] mx-auto relative z-10">
      {/* Imagen Principal Grande */}
      <div
        onClick={() => setIsModalOpen(true)}
        className="relative w-full h-[32rem] sm:h-[38rem] md:h-[40rem] overflow-hidden bg-accent-cream shadow-[0_25px_60px_rgba(23,54,46,0.12)] border-[5px] border-white group cursor-zoom-in active:scale-[0.99] transition-transform duration-150"
        style={{ borderRadius: "10rem 0 10rem 0" }}
      >
        {/* Slide actual (sin transiciones de opacidad/fondo al cambiar, solo zoom en hover) */}
        <div
          className="w-full h-full bg-cover bg-center transform group-hover:scale-[1.03] transition-transform duration-300"
          style={{
            backgroundImage: `url('${images[activeIdx]}')`,
          }}
          role="img"
          aria-label={`${name} - imagen ${activeIdx + 1} de ${images.length}. Clic para ampliar.`}
        />

        {/* Botones de navegación (con e.stopPropagation para no abrir el modal) */}
        {showNavigation ? (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              type="button"
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary shadow-md backdrop-blur-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary shadow-md backdrop-blur-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        {/* Indicador flotante (badge) */}
        {showNavigation ? (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#17362e]/80 backdrop-blur-sm px-3.5 py-1 text-xs font-bold text-white shadow-sm tracking-wider select-none">
            {activeIdx + 1} / {images.length}
          </div>
        ) : null}
      </div>

      {/* Miniaturas (Thumbnails) */}
      {showNavigation ? (
        <div className="flex justify-center gap-3 mt-1">
          {images.map((imgUrl, index) => (
            <button
              key={`${imgUrl}-${index}`}
              onClick={() => setActiveIdx(index)}
              type="button"
              className={`relative h-16 w-16 overflow-hidden bg-accent-cream border-2 transition-all duration-200 hover:border-accent-warm hover:scale-105 ${
                index === activeIdx
                  ? "border-accent-warm shadow-sm scale-105"
                  : "border-surface-container/60"
              }`}
              style={{ borderRadius: "1.5rem 0 1.5rem 0" }}
              aria-label={`Ver imagen ${index + 1}`}
              aria-current={index === activeIdx ? "true" : "false"}
            >
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: `url('${imgUrl}')` }}
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* Lightbox / Modal de imagen ampliada */}
      {isModalOpen ? (
        <div
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/40 backdrop-blur-2xl p-4 cursor-zoom-out animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ampliada de ${name}`}
        >
          {/* Botón de cerrar (estilo flotante oscuro) */}
          <button
            onClick={() => setIsModalOpen(false)}
            type="button"
            className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary shadow-md border border-surface-container/60 transition-all hover:scale-105 active:scale-95 cursor-pointer z-50"
            aria-label="Cerrar vista ampliada"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Contenedor de la imagen y flechas */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-full max-h-[85vh] flex items-center justify-center"
          >
            {/* Flecha izquierda en modal (estilo flotante oscuro) */}
            {showNavigation ? (
              <button
                onClick={handlePrev}
                type="button"
                className="absolute left-4 md:-left-24 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary shadow-md border border-surface-container/60 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            ) : null}

            {/* Imagen ampliada con marco de foto premium */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIdx]}
              alt={`${name} - vista ampliada`}
              className="max-w-[85vw] max-h-[78vh] md:max-w-[75vw] md:max-h-[75vh] object-contain rounded-2xl border-[6px] border-white shadow-[0_24px_70px_rgba(23,54,46,0.18)] select-none cursor-default"
            />

            {/* Flecha derecha en modal (estilo flotante oscuro) */}
            {showNavigation ? (
              <button
                onClick={handleNext}
                type="button"
                className="absolute right-4 md:-right-24 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/90 hover:bg-white text-primary shadow-md border border-surface-container/60 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Siguiente imagen"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            ) : null}
          </div>

          {/* Indicador inferior en el modal (estilo oscuro translúcido) */}
          {showNavigation ? (
            <div className="mt-6 rounded-full bg-[#17362e]/10 border border-[#17362e]/15 px-4 py-1.5 text-xs font-bold tracking-wider text-primary backdrop-blur-sm select-none">
              {activeIdx + 1} / {images.length}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
