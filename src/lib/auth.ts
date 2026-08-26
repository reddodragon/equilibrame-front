import {
  apiClient,
  clearStoredSession,
  storeAccessToken,
} from "@/lib/api-client";
import type { AuthUser } from "@/types/auth";

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface AuthSession {
  accessToken: string;
  user: AuthUser;
}

export type GoogleAuthCallbackErrorCode =
  | "ACCOUNT_PROVIDER_CONFLICT"
  | "GOOGLE_ACCOUNT_CONFLICT"
  | "GOOGLE_AUTH_FAILED"
  | "GOOGLE_EMAIL_REQUIRED";

const GOOGLE_CALLBACK_ERROR_MESSAGES: Record<GoogleAuthCallbackErrorCode, string> = {
  ACCOUNT_PROVIDER_CONFLICT:
    "Ese email ya existe con otro método de ingreso. Probá iniciar sesión con tu contraseña.",
  GOOGLE_ACCOUNT_CONFLICT:
    "No pudimos vincular la cuenta de Google con este usuario. Probá de nuevo o contactanos.",
  GOOGLE_AUTH_FAILED:
    "Google canceló o rechazó la autenticación. Probá de nuevo.",
  GOOGLE_EMAIL_REQUIRED:
    "Tu cuenta de Google no compartió un email válido. Usá otra cuenta o registrate manualmente.",
};

function persistSession(session: AuthSession): AuthSession {
  storeAccessToken(session.accessToken);
  return session;
}

export const authApi = {
  async completeGoogleAuth(accessToken: string) {
    storeAccessToken(accessToken);

    try {
      return await this.getProfile();
    } catch (error) {
      clearStoredSession("refresh-failed");
      throw error;
    }
  },

  getGoogleAuthUrl() {
    if (process.env.NEXT_PUBLIC_GOOGLE_AUTH_URL) {
      return process.env.NEXT_PUBLIC_GOOGLE_AUTH_URL;
    }

    const apiUrl = (
      process.env.NEXT_PUBLIC_API_URL ??
      (process.env.NODE_ENV === "development" ? "http://localhost:3001/api" : "")
    ).replace(/\/+$/, "");
    return apiUrl ? `${apiUrl}/auth/google` : "";
  },

  getGoogleCallbackErrorMessage(code: GoogleAuthCallbackErrorCode | string) {
    return GOOGLE_CALLBACK_ERROR_MESSAGES[code as GoogleAuthCallbackErrorCode] ??
      "No pudimos completar el ingreso con Google. Probá de nuevo.";
  },

  getProfile() {
    return apiClient.get<AuthUser>("/auth/profile");
  },

  async login(input: LoginInput) {
    const session = await apiClient.post<AuthSession>("/auth/login", input, {
      requiresAuth: false,
      retryOnUnauthorized: false,
    });

    return persistSession(session);
  },

  async logout() {
    try {
      await apiClient.post<{ message: string }>(
        "/auth/logout",
        undefined,
        {
          requiresAuth: false,
          retryOnUnauthorized: false,
        }
      );
    } finally {
      clearStoredSession("manual");
    }
  },

  async register(input: RegisterInput) {
    const session = await apiClient.post<AuthSession>("/auth/register", input, {
      requiresAuth: false,
      retryOnUnauthorized: false,
    });

    return persistSession(session);
  },
};
