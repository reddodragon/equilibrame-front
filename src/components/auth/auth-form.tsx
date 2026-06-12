"use client";

import { AuthFormPanel } from "@/components/auth/organisms/auth-form-panel";
import { AuthTemplate } from "@/components/auth/templates/auth-template";
import { useAuthForm } from "@/hooks/use-auth-form";

type AuthMode = "login" | "register";

interface AuthFormProps {
  mode: AuthMode;
}

export function AuthForm({ mode }: AuthFormProps) {
  return (
    <AuthTemplate>
      <AuthFormPanel {...useAuthForm(mode)} mode={mode} />
    </AuthTemplate>
  );
}
