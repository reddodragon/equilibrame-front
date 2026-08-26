"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

export function AuthCallbackHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { completeGoogleAuth, resolveGoogleErrorMessage, setErrorMessage } = useAuth();
  const accessToken = searchParams.get("accessToken");
  const errorCode = searchParams.get("error");
  const initialErrorMessage = React.useMemo(() => {
    if (errorCode) {
      return resolveGoogleErrorMessage(errorCode);
    }

    if (!accessToken) {
      return "El callback llegó sin access token. Volvé a iniciar sesión desde Google.";
    }

    return null;
  }, [accessToken, errorCode, resolveGoogleErrorMessage]);
  const [runtimeError, setRuntimeError] = React.useState<string | null>(null);
  const hasHandled = React.useRef(false);

  React.useEffect(() => {
    if (hasHandled.current || initialErrorMessage || !accessToken) {
      return;
    }

    hasHandled.current = true;

    void completeGoogleAuth(accessToken)
      .then((user) => {
        setErrorMessage(null);
        const returnTo = window.sessionStorage.getItem("auth:return-to") ?? "/";
        window.sessionStorage.removeItem("auth:return-to");
        const hasResellerAccess =
          user.role === "ENTREPRENEUR" || user.role === "ADMIN";

        router.replace(
          returnTo === "/revendedores" && !hasResellerAccess
            ? "/revendedores?access=not-approved"
            : returnTo
        );
      })
      .catch((error) => {
        const nextMessage =
          error instanceof Error
            ? error.message
            : "No pudimos completar el acceso con Google.";

        setRuntimeError(nextMessage);
        setErrorMessage(nextMessage);
      });
  }, [accessToken, completeGoogleAuth, initialErrorMessage, router, setErrorMessage]);

  const failureMessage = runtimeError ?? initialErrorMessage;

  if (failureMessage) {
    return (
      <div className="space-y-4 rounded-3xl border border-red-200 bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl text-on-surface">No pudimos completar tu ingreso</h1>
        <p className="text-sm text-on-surface-variant">{failureMessage}</p>
        <Link
          href="/login"
          className="inline-flex rounded-pill bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-deep"
        >
          Volver a login
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-3xl border border-surface-container bg-white p-8 shadow-xl">
      <div className="flex justify-center">
        <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
      </div>
      <h1 className="text-center font-display text-3xl text-on-surface">Conectando tu cuenta</h1>
      <p className="text-center text-sm text-on-surface-variant">
        Estamos validando tu ingreso con Google...
      </p>
    </div>
  );
}
