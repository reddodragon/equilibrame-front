import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { authApi } from "@/lib/auth";
import {
  apiClient,
  ApiError,
  resetApiClientForTests,
  storeAccessToken,
  subscribeToSessionEvents,
} from "@/lib/api-client";
import type { AuthUser } from "@/types/auth";

const mockUser: AuthUser = {
  avatarUrl: null,
  createdAt: "2026-06-11T12:00:00.000Z",
  email: "auth@equli.test",
  firstName: "Equli",
  id: "user_123",
  isActive: true,
  isEmailVerified: true,
  lastName: "Tester",
  phone: null,
  provider: "LOCAL",
  role: "CUSTOMER",
  updatedAt: "2026-06-11T12:00:00.000Z",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: {
      "content-type": "application/json",
    },
    status,
  });
}

function successResponse<T>(data: T, status = 200) {
  return jsonResponse(
    {
      data,
      success: true,
    },
    status
  );
}

function errorResponse(status: number, message: string) {
  return jsonResponse(
    {
      message,
      statusCode: status,
      success: false,
    },
    status
  );
}

describe("apiClient auth flow", () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_API_URL = "http://localhost:3001/api";
    resetApiClientForTests();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    resetApiClientForTests();
  });

  it("reutiliza un único refresh para requests concurrentes con 401", async () => {
    storeAccessToken("expired-token");

    let refreshCalls = 0;
    let profileCalls = 0;

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input);
        const authorization = new Headers(init?.headers).get("Authorization");

        if (url.endsWith("/auth/refresh")) {
          refreshCalls += 1;
          return successResponse({
            accessToken: "fresh-token",
            user: mockUser,
          });
        }

        if (url.endsWith("/auth/profile")) {
          profileCalls += 1;

          if (authorization === "Bearer expired-token") {
            return errorResponse(401, "Unauthorized");
          }

          expect(authorization).toBe("Bearer fresh-token");
          return successResponse(mockUser);
        }

        throw new Error(`Unexpected URL: ${url}`);
      })
    );

    const [firstProfile, secondProfile] = await Promise.all([
      apiClient.get<AuthUser>("/auth/profile"),
      apiClient.get<AuthUser>("/auth/profile"),
    ]);

    expect(firstProfile.email).toBe(mockUser.email);
    expect(secondProfile.id).toBe(mockUser.id);
    expect(refreshCalls).toBe(1);
    expect(profileCalls).toBe(4);
  });

  it("limpia la sesión si refresh falla", async () => {
    storeAccessToken("expired-token");

    const clearEvents: string[] = [];
    const profileAuthorizations: Array<string | null> = [];
    const unsubscribe = subscribeToSessionEvents((event) => {
      clearEvents.push(event.reason);
    });

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input);
        const authorization = new Headers(init?.headers).get("Authorization");

        if (url.endsWith("/auth/refresh")) {
          return errorResponse(401, "Refresh token expired");
        }

        if (url.endsWith("/auth/profile")) {
          profileAuthorizations.push(authorization);
          return errorResponse(401, "Unauthorized");
        }

        throw new Error(`Unexpected URL: ${url}`);
      })
    );

    await expect(apiClient.get<AuthUser>("/auth/profile")).rejects.toBeInstanceOf(ApiError);
    await expect(apiClient.get<AuthUser>("/auth/profile")).rejects.toMatchObject({ status: 401 });

    unsubscribe();
    expect(clearEvents).toEqual(["refresh-failed", "refresh-failed"]);
    expect(profileAuthorizations).toEqual(["Bearer expired-token", null]);
  });

  it("usa el token del callback Google para bootstrappear profile", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input);
        const authorization = new Headers(init?.headers).get("Authorization");

        if (url.endsWith("/auth/profile")) {
          expect(authorization).toBe("Bearer google-callback-token");
          return successResponse(mockUser);
        }

        throw new Error(`Unexpected URL: ${url}`);
      })
    );

    const profile = await authApi.completeGoogleAuth("google-callback-token");

    expect(profile.email).toBe(mockUser.email);
  });
});
