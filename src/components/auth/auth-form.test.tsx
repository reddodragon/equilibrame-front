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

function Harness({
  state,
  errorMessage = null,
  isResellerFlow = false,
  mode = "login",
}: {
  errorMessage?: string | null;
  isResellerFlow?: boolean;
  mode?: "login" | "register";
  state: AuthUiState;
}) {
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
      isResellerFlow={isResellerFlow}
      mode={mode}
      onSubmit={(event) => event.preventDefault()}
      returnTo="/"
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

  it("permite alternar el registro personal y el registro para revendedores", () => {
    render(<Harness mode="register" state="idle" />);

    expect(screen.getByRole("link", { name: "Cuenta personal" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Quiero revender" })).toHaveAttribute(
      "href",
      "/register?for=reseller"
    );
  });

  it("marca como activo el registro para revendedores", () => {
    render(<Harness isResellerFlow mode="register" state="idle" />);

    expect(screen.getByRole("link", { name: "Quiero revender" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Cuenta personal" })).toHaveAttribute(
      "href",
      "/register"
    );
  });
});
