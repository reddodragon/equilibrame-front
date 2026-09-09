import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/lib/api-client";
import { createFairsService } from "./fairs-service";

vi.mock("@/lib/api-client", () => ({
  apiClient: { get: vi.fn(), post: vi.fn(), patch: vi.fn(), delete: vi.fn() },
}));

describe("fairs data source", () => {
  beforeEach(() => vi.clearAllMocks());

  it("keeps API empty states instead of inserting examples", async () => {
    vi.mocked(apiClient.get).mockResolvedValue([]);
    await expect(createFairsService("api").getAll()).resolves.toEqual([]);
  });

  it("propagates API failures without hiding them behind demo data", async () => {
    vi.mocked(apiClient.get).mockRejectedValue(new Error("offline"));
    await expect(createFairsService("api").getAll()).rejects.toThrow("offline");
  });

  it("loads isolated demo fixtures without HTTP requests", async () => {
    const service = createFairsService("demo");
    const fairs = await service.getAll();
    expect(fairs).toHaveLength(2);
    fairs[0].title = "changed";
    expect((await service.getAll())[0].title).not.toBe("changed");
    expect(apiClient.get).not.toHaveBeenCalled();
  });

  it("rejects every demo write, including uploads", async () => {
    const service = createFairsService("demo");
    const [fair] = await service.getAll();
    for (const operation of [
      service.create(fair), service.update(fair.id, {}), service.delete(fair.id),
      service.uploadFlyer(new File(["test"], "test.png")),
    ]) {
      await expect(operation).rejects.toThrow("demostración");
    }
    expect(apiClient.post).not.toHaveBeenCalled();
    expect(apiClient.patch).not.toHaveBeenCalled();
    expect(apiClient.delete).not.toHaveBeenCalled();
  });

  it("preserves the real API mutation contract", async () => {
    const service = createFairsService("api");
    await service.update("fair-1", { title: "Real" });
    await service.delete("fair-1");
    expect(apiClient.patch).toHaveBeenCalledWith("/fairs/fair-1", { title: "Real" });
    expect(apiClient.delete).toHaveBeenCalledWith("/fairs/fair-1");
  });

  it("rejects unknown sources", () => {
    expect(() => createFairsService("typo")).toThrow("NEXT_PUBLIC_FAIRS_SOURCE");
  });
});
