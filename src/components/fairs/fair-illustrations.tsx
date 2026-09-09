// Componentes botánicos decorativos
export function BotanicalLeafRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 90C30 80 50 50 50 10"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="0.8"
      />
    </svg>
  );
}

export function BotanicalLeafLeft({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="scale(-1, 1) translate(-100, 0)">
        <path
          d="M10 90C30 80 50 50 50 10"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M32 68C20 65 15 55 20 48C28 45 35 55 32 68Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M44 44C32 40 28 30 33 24C41 20 48 30 44 44Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M38 72C48 75 55 68 53 60C50 50 40 60 38 72Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M48 48C58 50 65 42 63 34C60 25 50 35 48 48Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M50 10C53 22 47 30 40 28C35 25 42 12 50 10Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

// Componente de flyer botánico generativo por código para ferias sin imagen cargada
export function BotanicalFlyerPlaceholder({ title, date, location }: { title: string; date: string; location: string }) {
  return (
    <div className="relative w-full h-full min-h-[300px] bg-gradient-to-br from-[#17362e] to-[#0c1f1a] overflow-hidden flex flex-col justify-between p-6 text-white border-b border-surface-container/60 select-none">
      {/* Círculos y hojas decorativas de fondo */}
      <div className="absolute top-[-10%] right-[-10%] w-48 h-48 rounded-full bg-accent-mint/5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 rounded-full bg-accent-warm/5 blur-2xl pointer-events-none" />
      <BotanicalLeafLeft className="absolute -left-12 -bottom-12 w-48 h-48 text-accent-mint/10 pointer-events-none rotate-12" />

      {/* Marca / Branding superior */}
      <div className="relative z-10 flex justify-between items-center">
        <span className="font-display text-sm tracking-[0.3em] font-light text-accent-mint/80">
          EQULI
        </span>
        <span className="font-label text-[9px] font-bold uppercase tracking-widest text-accent-warm bg-white/5 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur-xs">
          Evento Oficial
        </span>
      </div>

      {/* Info central de la feria */}
      <div className="relative z-10 my-auto text-center px-2 py-4">
        <span className="font-label text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-warm block mb-2">
          Invitación Especial
        </span>
        <h4 className="font-display text-lg sm:text-xl font-medium leading-snug tracking-wide text-white/95 balance mb-1">
          {title}
        </h4>
        <div className="w-8 h-[1px] bg-accent-mint/40 mx-auto my-3" />
        <p className="text-xs text-white/70 italic max-w-[200px] mx-auto line-clamp-2">
          {location}
        </p>
      </div>

      {/* Info inferior de fecha */}
      <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-white/60">
        <span className="font-label tracking-wider uppercase font-semibold">Te Esperamos</span>
        <span className="font-semibold text-accent-mint tracking-wide">{date.split(" y ")[0] || date}</span>
      </div>
    </div>
  );
}

