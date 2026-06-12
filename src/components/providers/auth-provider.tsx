"use client";

import * as React from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { ApiError, subscribeToSessionEvents } from "@/lib/api-client";
import {
  authQueryKeys,
  authService,
  type AuthSession,
  type LoginInput,
  type RegisterInput,
} from "@/services/auth-service";
import type { AuthUser } from "@/types/auth";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  errorMessage: string | null;
  isAuthenticated: boolean;
  login: (input: LoginInput) => Promise<AuthSession>;
  logout: () => Promise<void>;
  register: (input: RegisterInput) => Promise<AuthSession>;
  setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>;
  status: AuthStatus;
  user: AuthUser | null;
  completeGoogleAuth: (accessToken: string) => Promise<AuthUser>;
  resolveGoogleErrorMessage: (code: string) => string;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

const CALLBACK_ROUTE = "/auth/callback";

function isAuthError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

function getBootstrapErrorMessage(error: unknown): string | null {
  if (isAuthError(error) && error.status === 401) {
    return null;
  }

  if (isAuthError(error)) {
    return error.message;
  }

  return "No pudimos verificar tu sesión. Probá de nuevo en unos segundos.";
}

export function AuthProvider({ children }: React.PropsWithChildren) {
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const [localErrorMessage, setErrorMessage] = React.useState<string | null>(null);
  const isCallbackRoute = pathname === CALLBACK_ROUTE;

  const profileQuery = useQuery({
    enabled: !isCallbackRoute,
    queryFn: authService.getProfile,
    queryKey: authQueryKeys.profile(),
    staleTime: 60_000,
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (session) => {
      queryClient.setQueryData(authQueryKeys.profile(), session.user);
      setErrorMessage(null);
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (session) => {
      queryClient.setQueryData(authQueryKeys.profile(), session.user);
      setErrorMessage(null);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSettled: () => {
      queryClient.setQueryData(authQueryKeys.profile(), null);
      setErrorMessage(null);
    },
  });

  const completeGoogleAuthMutation = useMutation({
    mutationFn: authService.completeGoogleAuth,
    onSuccess: (profile) => {
      queryClient.setQueryData(authQueryKeys.profile(), profile);
      setErrorMessage(null);
    },
  });

  React.useEffect(() => {
    const unsubscribe = subscribeToSessionEvents((event) => {
      if (event.type === "session-cleared") {
        queryClient.setQueryData(authQueryKeys.profile(), null);
        void queryClient.cancelQueries({ queryKey: authQueryKeys.profile() });
      }
    });

    return unsubscribe;
  }, [queryClient]);

  const user = profileQuery.data ?? null;
  const status: AuthStatus =
    !isCallbackRoute && profileQuery.isPending
      ? "loading"
      : user
        ? "authenticated"
        : "unauthenticated";
  const errorMessage =
    localErrorMessage ?? (profileQuery.error ? getBootstrapErrorMessage(profileQuery.error) : null);

  const login = React.useCallback(async (input: LoginInput) => {
    return loginMutation.mutateAsync(input);
  }, [loginMutation]);

  const register = React.useCallback(async (input: RegisterInput) => {
    return registerMutation.mutateAsync(input);
  }, [registerMutation]);

  const logout = React.useCallback(async () => {
    await logoutMutation.mutateAsync();
  }, [logoutMutation]);

  const completeGoogleAuth = React.useCallback(async (accessToken: string) => {
    return completeGoogleAuthMutation.mutateAsync(accessToken);
  }, [completeGoogleAuthMutation]);

  const resolveGoogleErrorMessage = React.useCallback(
    (code: string) => authService.getGoogleCallbackErrorMessage(code),
    []
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      completeGoogleAuth,
      errorMessage,
      isAuthenticated: status === "authenticated",
      login,
      logout,
      register,
      resolveGoogleErrorMessage,
      setErrorMessage,
      status,
      user,
    }),
    [completeGoogleAuth, errorMessage, login, logout, register, resolveGoogleErrorMessage, status, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider.");
  }

  return context;
}
