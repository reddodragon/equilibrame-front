"use client";

import { AuthFormPanel } from "@/components/auth/organisms/auth-form-panel";
import { AuthTemplate } from "@/components/auth/templates/auth-template";
import { useAuthForm } from "@/hooks/use-auth-form";

type AuthMode = "login" | "register";

interface AuthFormProps {
  audience?: "reseller";
  mode: AuthMode;
}

export function AuthForm({ audience, mode }: AuthFormProps) {
  const authForm = useAuthForm(mode, audience);

  return (
    <AuthTemplate mode={mode} state={authForm.uiState}>
      <AuthFormPanel {...authForm} mode={mode} />
    </AuthTemplate>
  );
}
