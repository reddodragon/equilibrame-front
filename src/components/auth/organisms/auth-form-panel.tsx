"use client";

import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { AuthStateMessage } from "@/components/auth/molecules/auth-state-message";
import { FormField } from "@/components/auth/molecules/form-field";
import { OauthActions } from "@/components/auth/molecules/oauth-actions";
import { Spinner } from "@/components/auth/atoms/spinner";
import { Button } from "@/components/ui/button";
import type { AuthFormValues, AuthUiState } from "@/hooks/use-auth-form";

type AuthMode = "login" | "register";

interface AuthFormPanelProps {
  copy: {
    alternateHref: string;
    alternateLabel: string;
    description: string;
    eyebrow: string;
    submitLabel: string;
    title: string;
  };
  errorMessage: string | null;
  form: UseFormReturn<AuthFormValues>;
  googleAuthUrl: string;
  isBusy: boolean;
  isResellerFlow?: boolean;
  mode: AuthMode;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  returnTo: string;
  uiState: AuthUiState;
}

const stateCopy: Partial<Record<AuthUiState, { eyebrow: string; title: string; description: string }>> = {
  loading: {
    eyebrow: "Validando tu cuenta",
    title: "Iniciando sesión",
    description: "Estamos verificando tus datos de forma segura. Esto va a tomar sólo un momento.",
  },
  error: {
    eyebrow: "Revisá tus datos",
    title: "No pudimos ingresar",
    description: "El email o la contraseña no coinciden. Corregí los datos y volvé a intentar.",
  },
  "signed-in": {
    eyebrow: "Sesión iniciada",
    title: "Qué bueno tenerte acá",
    description: "Tu cuenta está lista. Ya podés continuar explorando aromas y beneficios personalizados.",
  },
};

export function AuthFormPanel({
  copy,
  errorMessage,
  form,
  googleAuthUrl,
  isBusy,
  isResellerFlow = false,
  mode,
  onSubmit,
  returnTo,
  uiState,
}: AuthFormPanelProps) {
  const {
    formState: { errors },
    register,
  } = form;
  const visibleCopy = stateCopy[uiState] ?? copy;

  return (
    <div className="w-full max-w-[480px]">
      <div className="mb-6 flex items-start justify-between gap-6">
        <div className="space-y-2">
          <p
            className={`font-label text-[11px] font-bold uppercase tracking-[0.2em] ${
              uiState === "error" ? "text-error" : "text-accent-warm"
            }`}
          >
            {visibleCopy.eyebrow}
          </p>
          <h2 className="font-display text-[2.7rem] font-medium leading-none text-primary sm:text-[3.25rem]">
            {visibleCopy.title}
          </h2>
          <p className="max-w-md text-sm leading-6 text-on-surface-variant sm:text-base">
            {visibleCopy.description}
          </p>
        </div>
      </div>

      <AuthStateMessage errorMessage={errorMessage} state={uiState} />

      {uiState === "signed-in" ? (
        <div className="space-y-3">
          <Button
            aria-label="Sesión lista"
            className="h-14 w-full font-label text-xs uppercase tracking-[0.16em]"
            disabled
          >
            Continuar a la tienda
          </Button>
          <div className="flex h-[54px] items-center justify-center rounded-pill border border-accent-mint bg-[#e8f4f0] text-sm font-semibold text-primary">
            ✓ Sesión verificada
          </div>
        </div>
      ) : (
        <>
          {mode === "register" ? (
            <nav
              aria-label="Tipo de cuenta"
              className="mb-6 grid grid-cols-2 border-b border-surface-container"
            >
              <Link
                aria-current={!isResellerFlow ? "page" : undefined}
                className={`relative px-3 py-3 text-center text-xs font-semibold transition ${
                  !isResellerFlow
                    ? "text-primary after:absolute after:inset-x-5 after:bottom-[-1px] after:h-px after:bg-accent-warm"
                    : "text-on-surface-variant/65 hover:text-primary"
                }`}
                href="/register"
              >
                Cuenta personal
              </Link>
              <Link
                aria-current={isResellerFlow ? "page" : undefined}
                className={`relative px-3 py-3 text-center text-xs font-semibold transition ${
                  isResellerFlow
                    ? "text-primary after:absolute after:inset-x-5 after:bottom-[-1px] after:h-px after:bg-accent-warm"
                    : "text-on-surface-variant/65 hover:text-primary"
                }`}
                href="/register?for=reseller"
              >
                Quiero revender
              </Link>
            </nav>
          ) : null}

          <form className="space-y-[18px]" noValidate onSubmit={onSubmit}>
            {mode === "register" ? (
              <div className="grid gap-[18px] sm:grid-cols-2">
                <FormField
                  autoComplete="given-name"
                  disabled={isBusy}
                  error={errors.firstName?.message}
                  label="Nombre"
                  maxLength={100}
                  placeholder="Tu nombre"
                  {...register("firstName")}
                />
                <FormField
                  autoComplete="family-name"
                  disabled={isBusy}
                  error={errors.lastName?.message}
                  label="Apellido"
                  maxLength={100}
                  placeholder="Tu apellido"
                  {...register("lastName")}
                />
              </div>
            ) : null}

            <FormField
              autoComplete="email"
              disabled={isBusy}
              error={errors.email?.message}
              label="Email"
              placeholder="vos@ejemplo.com"
              type="email"
              {...register("email", { required: "Necesitamos tu email." })}
            />

            {mode === "register" ? (
              <FormField
                autoComplete="tel"
                disabled={isBusy}
                error={errors.phone?.message}
                label="Teléfono"
                maxLength={50}
                placeholder="+54 9 11 1234 5678"
                type="tel"
                {...register("phone")}
              />
            ) : null}

            <FormField
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              disabled={isBusy}
              error={errors.password?.message}
              label="Contraseña"
              placeholder="••••••••"
              type="password"
              {...register("password", {
                minLength: {
                  message: "La contraseña debe tener al menos 8 caracteres.",
                  value: 8,
                },
                required: "Necesitamos tu contraseña.",
              })}
            />

            <Button
              aria-busy={uiState === "loading"}
              aria-label={copy.submitLabel}
              className="h-14 w-full bg-accent-mint font-label text-xs uppercase tracking-[0.16em] text-primary hover:bg-primary hover:text-white"
              disabled={isBusy}
              type="submit"
            >
              {uiState === "loading" ? <Spinner /> : null}
              {uiState === "loading" ? "Ingresando..." : copy.submitLabel}
            </Button>
          </form>

          <OauthActions
            disabled={isBusy}
            googleAuthUrl={googleAuthUrl}
            returnTo={returnTo}
          />
        </>
      )}

      <p className="mt-5 text-center text-sm text-on-surface-variant">
        {mode === "login" ? "¿Todavía no tenés cuenta? " : "¿Ya tenés cuenta? "}
        <Link href={copy.alternateHref} className="font-bold text-accent-warm">
          {copy.alternateLabel}
        </Link>
      </p>
    </div>
  );
}
