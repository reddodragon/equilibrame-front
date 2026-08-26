import { AlertCircle } from "lucide-react";
import type { AuthUiState } from "@/hooks/use-auth-form";

interface AuthStateMessageProps {
  errorMessage: string | null;
  state: AuthUiState;
}

const COPY_BY_STATE: Record<AuthUiState, { body: string; title: string }> = {
  error: {
    body: "Credenciales incorrectas. Intentá nuevamente.",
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

  if (state !== "error") {
    return (
      <div className="sr-only" data-testid="auth-state-message">
        <p>{copy.title}</p>
        <p>{copy.body}</p>
      </div>
    );
  }

  return (
    <div
      className="mb-[18px] flex items-center gap-3 rounded-xl border border-[#e3aaa4] bg-[#fff1ef] px-4 py-3 text-sm text-[#8c241e]"
      data-testid="auth-state-message"
    >
      <AlertCircle className="h-5 w-5 shrink-0 text-error" />
      <div>
        <p className="font-semibold">{copy.title}</p>
        <p className="text-[13px]">{errorMessage || copy.body}</p>
      </div>
    </div>
  );
}
