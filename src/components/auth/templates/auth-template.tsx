import type { PropsWithChildren } from "react";
import type { AuthUiState } from "@/hooks/use-auth-form";

const visualTitles: Record<AuthUiState, string> = {
  idle: "Tu espacio, tus aromas, tu momento.",
  loading: "Tu espacio, tus aromas, tu momento.",
  error: "Tu espacio, tus aromas, tu momento.",
  "signed-in": "Tu equilibrio te estaba esperando.",
};

interface AuthTemplateProps extends PropsWithChildren {
  mode?: "login" | "register";
  state?: AuthUiState;
}

export function AuthTemplate({
  children,
  mode = "login",
  state = "idle",
}: AuthTemplateProps) {
  return (
    <div className="grid min-h-[calc(100vh-76px)] bg-surface lg:grid-cols-[minmax(0,48%)_minmax(0,52%)]">
      <aside className="relative hidden overflow-hidden bg-primary lg:block">
        <div
          className="absolute inset-9 bg-cover bg-center"
          style={{
            borderRadius: "9.375rem 0 9.375rem 0",
            backgroundImage:
              "linear-gradient(180deg,rgba(23,54,46,0.04),rgba(23,54,46,0.78)),url('https://images.unsplash.com/photo-1777383504162-1c041ab8dba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080')",
          }}
        />
        <div className="absolute bottom-[10%] left-[13%] right-[12%] flex flex-col gap-3">
          <p className="font-label text-[13px] font-bold uppercase tracking-[0.2em] text-accent-mint">
            {mode === "login" ? "Volvé a tu equilibrio" : "Creá tu propio ritual"}
          </p>
          <h1 className="max-w-[500px] font-display text-5xl italic leading-[1.05] text-surface">
            {visualTitles[state]}
          </h1>
          <p className="max-w-[500px] text-base leading-6 text-accent-mint">
            {mode === "login"
              ? "Ingresá para guardar favoritos, acceder a tus precios y continuar donde lo dejaste."
              : "Registrate para descubrir beneficios y construir una experiencia Equilíbrame a tu medida."}
          </p>
        </div>
      </aside>

      <section className="flex items-start justify-center px-5 py-16 sm:px-10 lg:items-center lg:px-20">
        {children}
      </section>
    </div>
  );
}
