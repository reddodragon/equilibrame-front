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
    alternateLabel: "Crear cuenta",
    description:
      "Ingresá con tu cuenta para revisar pedidos, precios mayoristas y beneficios exclusivos.",
    eyebrow: "Frontend Auth",
    submitLabel: "Ingresar",
    title: "Bienvenida de vuelta",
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

export function useAuthForm(mode: AuthMode) {
  const router = useRouter();
  const { errorMessage, isAuthenticated, login, register, setErrorMessage, status } = useAuth();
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
      router.replace("/");
    }, REDIRECT_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [router, uiState]);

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
    copy: AUTH_COPY[mode],
    errorMessage,
    form,
    googleAuthUrl: authService.getGoogleAuthCallbackUrl(),
    isBusy: uiState === "loading" || uiState === "signed-in",
    mode,
    onSubmit,
    uiState,
  };
}
