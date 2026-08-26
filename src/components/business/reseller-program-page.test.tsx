import { describe, expect, it } from "vitest";
import { hasResellerAccess } from "@/components/business/reseller-program-page";
import type { AuthUser } from "@/types/auth";

function createUser(role: AuthUser["role"]): AuthUser {
  return {
    id: "user-1",
    email: "persona@equli.test",
    firstName: null,
    lastName: null,
    phone: null,
    role,
    provider: "LOCAL",
    avatarUrl: null,
    isActive: true,
    isEmailVerified: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

describe("hasResellerAccess", () => {
  it("habilita únicamente perfiles revendedor o administrador", () => {
    expect(hasResellerAccess(createUser("ENTREPRENEUR"))).toBe(true);
    expect(hasResellerAccess(createUser("ADMIN"))).toBe(true);
    expect(hasResellerAccess(createUser("USER"))).toBe(false);
    expect(hasResellerAccess(null)).toBe(false);
  });
});
