"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { ApiError } from "@/lib/api-client";
import { useAuth } from "@/hooks/use-auth";
import { authService } from "@/services/auth-service";

type AuthMode = "login" | "register";
export type AuthUiState = "idle" | "loading" | "error" | "signed-in";

export interface AuthFormValues {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone: string;
}

const REDIRECT_DELAY_MS = 450;

export const AUTH_COPY = {
  login: {
    alternateHref: "/register",
    alternateLabel: "Creala acá",
    description:
      "Ingresá con tus datos para continuar tu experiencia Equilíbrame.",
    eyebrow: "Bienvenido de nuevo",
    submitLabel: "Ingresar",
    title: "Iniciá sesión",
  },
  register: {
    alternateHref: "/login",
    alternateLabel: "Ya tengo cuenta",
    description:
      "Creá tu cuenta para comprar, revender o gestionar pedidos con tu sesión siempre lista.",
    eyebrow: "Tu cuenta Equli",
    submitLabel: "Crear cuenta",
    title: "Abrí tu cuenta Equli",
  },
} satisfies Record<
  AuthMode,
  {
    alternateHref: string;
    alternateLabel: string;
    description: string;
    eyebrow: string;
    submitLabel: string;
    title: string;
  }
>;

function getErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    return error.message;
  }

  return "No pudimos completar la autenticación. Probá de nuevo.";
}

function toPayload(mode: AuthMode, values: AuthFormValues) {
  const payload = {
    email: values.email.trim(),
    password: values.password,
  };

  if (mode === "login") {
    return payload;
  }

  return {
    ...payload,
    firstName: values.firstName.trim() || undefined,
    lastName: values.lastName.trim() || undefined,
    phone: values.phone.trim() || undefined,
  };
}

export function useAuthForm(mode: AuthMode, audience?: "reseller") {
  const router = useRouter();
  const {
    errorMessage,
    isAuthenticated,
    login,
    register,
    setErrorMessage,
    status,
    user,
  } = useAuth();
  const isResellerFlow = audience === "reseller";
  const returnTo = isResellerFlow ? "/revendedores" : "/";
  const copy = isResellerFlow
    ? {
        ...AUTH_COPY[mode],
        alternateHref:
          mode === "login" ? "/register?for=reseller" : "/login?for=reseller",
        description:
          mode === "login"
            ? "Ingresá para validar tu cuenta y acceder al espacio exclusivo para revendedores."
            : "Creá tu cuenta. El acceso exclusivo se habilita únicamente cuando tu perfil está aprobado como revendedor.",
        eyebrow: mode === "login" ? "Acceso para revendedores" : "Cuenta de revendedor",
        title: mode === "login" ? "Ingresá a tu espacio" : "Creá tu cuenta",
      }
    : AUTH_COPY[mode];
  const [submissionState, setSubmissionState] = React.useState<AuthUiState>("idle");
  const form = useForm<AuthFormValues>({
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      phone: "",
    },
    mode: "onSubmit",
  });

  const uiState: AuthUiState =
    status === "authenticated" && isAuthenticated ? "signed-in" : submissionState;

  React.useEffect(() => {
    if (uiState !== "signed-in") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const hasResellerAccess =
        user?.role === "ENTREPRENEUR" || user?.role === "ADMIN";
      router.replace(
        isResellerFlow && !hasResellerAccess
          ? "/revendedores?access=not-approved"
          : returnTo
      );
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isResellerFlow, returnTo, router, uiState, user?.role]);

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmissionState("loading");
    setErrorMessage(null);

    try {
      if (mode === "login") {
        await login(toPayload("login", values));
      } else {
        await register(toPayload("register", values));
      }

      setSubmissionState("signed-in");
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
      setSubmissionState("error");
    }
  });

  return {
    copy,
    errorMessage,
    form,
    googleAuthUrl: authService.getGoogleAuthCallbackUrl(),
    isBusy: uiState === "loading" || uiState === "signed-in",
    isResellerFlow,
    mode,
    onSubmit,
    returnTo,
    uiState,
  };
}
