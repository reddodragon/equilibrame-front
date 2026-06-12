"use client";

import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";
import { AuthStateMessage } from "@/components/auth/molecules/auth-state-message";
import { FormField } from "@/components/auth/molecules/form-field";
import { OauthActions } from "@/components/auth/molecules/oauth-actions";
import { Spinner } from "@/components/auth/atoms/spinner";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  mode: AuthMode;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  uiState: AuthUiState;
}

export function AuthFormPanel({
  copy,
  errorMessage,
  form,
  googleAuthUrl,
  isBusy,
  mode,
  onSubmit,
  uiState,
}: AuthFormPanelProps) {
  const {
    formState: { errors },
    register,
  } = form;

  return (
    <Card className="w-full max-w-[34rem] rounded-[2rem] border-white/70 bg-white/90 shadow-[0_20px_70px_rgba(74,111,102,0.14)] backdrop-blur">
      <CardHeader className="space-y-5 p-8 pb-6">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            {copy.eyebrow}
          </span>
          <Link
            href={copy.alternateHref}
            className="text-sm font-medium text-primary transition-colors hover:text-accent-deep"
          >
            {copy.alternateLabel}
          </Link>
        </div>

        <div className="space-y-3">
          <CardTitle className="text-3xl leading-tight md:text-4xl">{copy.title}</CardTitle>
          <CardDescription className="max-w-lg text-sm leading-6 md:text-base">
            {copy.description}
          </CardDescription>
        </div>

        <AuthStateMessage errorMessage={errorMessage} state={uiState} />
      </CardHeader>

      <CardContent className="space-y-6 p-8 pt-0">
        <form className="space-y-4" noValidate onSubmit={onSubmit}>
          {mode === "register" ? (
            <div className="grid gap-4 md:grid-cols-2">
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
            placeholder="vos@equli.com"
            type="email"
            {...register("email", {
              required: "Necesitamos tu email.",
            })}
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
            placeholder="Mínimo 8 caracteres"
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
            className="w-full py-3 text-base"
            disabled={isBusy}
            type="submit"
          >
            {uiState === "loading" ? <Spinner /> : null}
            {uiState === "signed-in" ? "Sesión lista" : copy.submitLabel}
          </Button>
        </form>

        <OauthActions disabled={isBusy} googleAuthUrl={googleAuthUrl} />
      </CardContent>
    </Card>
  );
}
