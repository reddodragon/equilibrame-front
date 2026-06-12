import { cn } from "@/lib/utils";
import type { AuthUiState } from "@/hooks/use-auth-form";

interface AuthStateMessageProps {
  errorMessage: string | null;
  state: AuthUiState;
}

const COPY_BY_STATE: Record<AuthUiState, { body: string; title: string }> = {
  error: {
    body: "Revisá tus datos y volvé a intentar. No perdimos el contexto del formulario.",
    title: "Hubo un problema al autenticarte",
  },
  idle: {
    body: "Completá tus datos para entrar o crear tu cuenta sin salir de esta experiencia editorial.",
    title: "Tu sesión está lista para empezar",
  },
  loading: {
    body: "Estamos validando tus credenciales y preparando tu sesión segura.",
    title: "Ingresando a Equli",
  },
  "signed-in": {
    body: "Tu sesión quedó lista. Te redirigimos en un instante.",
    title: "Sesión iniciada correctamente",
  },
};

export function AuthStateMessage({ errorMessage, state }: AuthStateMessageProps) {
  const copy = COPY_BY_STATE[state];

  return (
    <div
      className={cn(
        "rounded-2xl border px-4 py-3 text-sm",
        state === "error" && "border-red-200 bg-red-50 text-error",
        state === "idle" && "border-primary/15 bg-primary/5 text-on-surface-variant",
        state === "loading" && "border-primary/15 bg-primary/5 text-primary",
        state === "signed-in" && "border-emerald-200 bg-emerald-50 text-emerald-700"
      )}
      data-testid="auth-state-message"
    >
      <p className="font-semibold">{copy.title}</p>
      <p className="mt-1 text-sm">{state === "error" && errorMessage ? errorMessage : copy.body}</p>
    </div>
  );
}
