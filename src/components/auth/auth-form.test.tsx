import * as React from "react";
import { render, screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";
import { AuthFormPanel } from "@/components/auth/organisms/auth-form-panel";
import type { AuthFormValues, AuthUiState } from "@/hooks/use-auth-form";

const copy = {
  alternateHref: "/register",
  alternateLabel: "Crear cuenta",
  description:
    "Ingresá con tu cuenta para revisar pedidos, precios mayoristas y beneficios exclusivos.",
  eyebrow: "Frontend Auth",
  submitLabel: "Ingresar",
  title: "Bienvenida de vuelta",
};

function Harness({ state, errorMessage = null }: { errorMessage?: string | null; state: AuthUiState }) {
  const form = useForm<AuthFormValues>({
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      password: "",
      phone: "",
    },
  });

  return (
    <AuthFormPanel
      copy={copy}
      errorMessage={errorMessage}
      form={form}
      googleAuthUrl="https://accounts.google.com/mock"
      isBusy={state === "loading" || state === "signed-in"}
      mode="login"
      onSubmit={(event) => event.preventDefault()}
      uiState={state}
    />
  );
}

describe("AuthFormPanel login states", () => {
  it("renderiza el estado idle", () => {
    render(<Harness state="idle" />);

    expect(screen.getByText("Tu sesión está lista para empezar")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ingresar" })).toBeEnabled();
  });

  it("renderiza el estado loading", () => {
    render(<Harness state="loading" />);

    expect(screen.getByText("Ingresando a Equli")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ingresar" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Ingresar" })).toHaveAttribute("aria-busy", "true");
  });

  it("renderiza el estado error", () => {
    render(<Harness errorMessage="Credenciales inválidas" state="error" />);

    expect(screen.getByText("Hubo un problema al autenticarte")).toBeInTheDocument();
    expect(screen.getByText("Credenciales inválidas")).toBeInTheDocument();
  });

  it("renderiza el estado signed-in antes del redirect", () => {
    render(<Harness state="signed-in" />);

    expect(screen.getByText("Sesión iniciada correctamente")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sesión lista" })).toBeDisabled();
  });
});
