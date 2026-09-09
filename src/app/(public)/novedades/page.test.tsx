import * as React from "react";
import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import NovedadesPage from "./page";
import { renderWithQueryClient } from "@/test/render-with-query-client";
import { DEMO_FAIRS } from "@/data/demo/fairs";

const service = vi.hoisted(() => ({
  source: "api",
  getAll: vi.fn(), create: vi.fn(), update: vi.fn(), delete: vi.fn(), uploadFlyer: vi.fn(),
}));
vi.mock("@/services/fairs-service", () => ({ fairsService: service }));
vi.mock("@/hooks/use-auth", () => ({ useAuth: () => ({ user: { role: "ADMIN" } }) }));

describe("Novedades data states", () => {
  beforeEach(() => {
    service.source = "api";
    service.getAll.mockReset();
  });

  it("shows the real empty state rather than demonstration events", async () => {
    service.getAll.mockResolvedValue([]);
    renderWithQueryClient(<NovedadesPage />);
    expect(await screen.findByText("No hay próximas ferias agendadas en este momento.")).toBeInTheDocument();
    expect(screen.queryByText(DEMO_FAIRS[0].title)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Gestionar Ferias" })).toBeInTheDocument();
  });

  it("announces errors and allows retrying the API", async () => {
    service.getAll.mockRejectedValueOnce(new Error("offline")).mockResolvedValue([]);
    renderWithQueryClient(<NovedadesPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("No pudimos cargar las ferias.");
    expect(screen.queryByText(DEMO_FAIRS[0].title)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reintentar" }));
    expect(await screen.findByText("No hay próximas ferias agendadas en este momento.")).toBeInTheDocument();
  });

  it("labels demo data and hides administration even for admins", async () => {
    service.source = "demo";
    service.getAll.mockResolvedValue(DEMO_FAIRS);
    renderWithQueryClient(<NovedadesPage />);
    expect(screen.getByRole("status")).toHaveTextContent("Modo demostración");
    expect(await screen.findByRole("heading", { name: DEMO_FAIRS[0].title, level: 3 })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Gestionar Ferias" })).not.toBeInTheDocument();
  });
});
