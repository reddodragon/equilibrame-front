import {
  authApi,
  type AuthSession,
  type GoogleAuthCallbackErrorCode,
  type LoginInput,
  type RegisterInput,
} from "@/lib/auth";

export { type AuthSession, type LoginInput, type RegisterInput };

export const authQueryKeys = {
  profile: () => ["auth", "profile"] as const,
};

export const authService = {
  completeGoogleAuth: (accessToken: string) => authApi.completeGoogleAuth(accessToken),
  getGoogleAuthCallbackUrl: () => authApi.getGoogleAuthUrl(),
  getGoogleCallbackErrorMessage: (code: GoogleAuthCallbackErrorCode | string) =>
    authApi.getGoogleCallbackErrorMessage(code),
  getProfile: () => authApi.getProfile(),
  login: (input: LoginInput) => authApi.login(input),
  logout: () => authApi.logout(),
  register: (input: RegisterInput) => authApi.register(input),
};
