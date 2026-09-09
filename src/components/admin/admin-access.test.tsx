import * as React from "react";
import { screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminAccess } from "./admin-access";
import { ApiError } from "@/lib/api-client";
import { adminAccessService } from "@/services/admin-access-service";
import { renderWithQueryClient } from "@/test/render-with-query-client";

const auth = vi.hoisted(() => ({
  status: "authenticated",
  user: { id: "user-1", role: "ADMIN", isActive: true } as { id: string; role: string; isActive: boolean } | null,
}));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => auth }));
vi.mock("@/services/admin-access-service", () => ({ adminAccessService: { getAccess: vi.fn() } }));

function renderGate() {
  return renderWithQueryClient(<AdminAccess><h1>Contenido administrativo</h1></AdminAccess>);
}

describe("AdminAccess", () => {
  beforeEach(() => {
    auth.status = "authenticated";
    auth.user = { id: "user-1", role: "ADMIN", isActive: true };
    vi.mocked(adminAccessService.getAccess).mockReset();
  });

  it("does not request access or render content before login", () => {
    auth.status = "unauthenticated";
    auth.user = null;
    renderGate();
    expect(screen.getByRole("link", { name: "Iniciar sesión" })).toHaveAttribute("href", "/login");
    expect(adminAccessService.getAccess).not.toHaveBeenCalled();
    expect(screen.queryByText("Contenido administrativo")).not.toBeInTheDocument();
  });

  it("waits for the session without showing protected content", () => {
    auth.status = "loading";
    renderGate();
    expect(screen.getByRole("status")).toHaveTextContent("Verificando tu sesión");
    expect(adminAccessService.getAccess).not.toHaveBeenCalled();
  });

  it.each([401, 403])("fails closed when the API returns %s", async (status) => {
    vi.mocked(adminAccessService.getAccess).mockRejectedValue(new ApiError("Denied", status));
    renderGate();
    expect(await screen.findByRole("alert")).toHaveTextContent("no tiene acceso");
    expect(screen.queryByText("Contenido administrativo")).not.toBeInTheDocument();
  });

  it("does not interpret a network error as authorization", async () => {
    vi.mocked(adminAccessService.getAccess).mockRejectedValue(new Error("offline"));
    renderGate();
    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos verificar");
    expect(screen.queryByText("Contenido administrativo")).not.toBeInTheDocument();
  });

  it("requires the capability returned by the API, not merely the local role", async () => {
    vi.mocked(adminAccessService.getAccess).mockResolvedValue({ role: "USER", permissions: [] });
    renderGate();
    expect(await screen.findByRole("alert")).toHaveTextContent("no tiene acceso");
  });

  it("shows the admin shell after API approval and hides it on logout", async () => {
    vi.mocked(adminAccessService.getAccess).mockResolvedValue({ role: "ADMIN", permissions: ["admin:access"] });
    const { rerender } = renderGate();
    expect(await screen.findByText("Contenido administrativo")).toBeInTheDocument();
    auth.user = null;
    auth.status = "unauthenticated";
    rerender(<AdminAccess><h1>Contenido administrativo</h1></AdminAccess>);
    expect(screen.queryByText("Contenido administrativo")).not.toBeInTheDocument();
  });

  it("does not request access for an inactive account", () => {
    auth.user!.isActive = false;
    renderGate();
    expect(screen.getByRole("alert")).toHaveTextContent("no tiene acceso");
    expect(adminAccessService.getAccess).not.toHaveBeenCalled();
  });
});
