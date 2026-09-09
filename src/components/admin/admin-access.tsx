"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { ApiError } from "@/lib/api-client";
import { adminAccessService } from "@/services/admin-access-service";

// This gates rendering, not security: protected APIs independently authorize
// every request using the current account role from the database.
export function AdminAccess({ children }: { children: ReactNode }) {
  const { user, status } = useAuth();
  const access = useQuery({
    queryKey: ["admin", "access", user?.id, user?.role],
    queryFn: adminAccessService.getAccess,
    enabled: status === "authenticated" && !!user?.isActive,
    staleTime: 0,
    retry: false,
  });

  if (status === "loading") return <p role="status">Verificando tu sesión…</p>;
  if (!user) {
    return (
      <section className="space-y-4">
        <h1 className="font-display text-4xl">Acceso administrativo</h1>
        <p>Iniciá sesión con una cuenta habilitada para administrar la tienda.</p>
        <Link href="/login" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Iniciar sesión</Link>
      </section>
    );
  }
  if (!user.isActive || (access.error instanceof ApiError && [401, 403].includes(access.error.status))) {
    return <p role="alert">Tu cuenta no tiene acceso al panel administrador.</p>;
  }
  if (access.isPending) return <p role="status">Verificando permisos…</p>;
  if (access.isError) {
    return (
      <div role="alert" className="space-y-4">
        <p>No pudimos verificar tus permisos. No se habilitó el panel.</p>
        <button type="button" onClick={() => void access.refetch()} className="min-h-11 font-semibold underline underline-offset-4">Reintentar</button>
      </div>
    );
  }
  if (!access.data?.permissions.includes("admin:access")) {
    return <p role="alert">Tu cuenta no tiene acceso al panel administrador.</p>;
  }
  return children;
}
