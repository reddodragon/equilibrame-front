import type { ReactNode } from "react";
import Link from "next/link";
import { AdminAccess } from "@/components/admin/admin-access";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-surface px-5 py-8 text-primary md:px-12">
      <div className="mx-auto max-w-6xl space-y-10">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-container pb-6">
          <span className="font-display text-3xl">Equilíbrame · Administración</span>
          <Link href="/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Volver a la tienda</Link>
        </header>
        <AdminAccess>{children}</AdminAccess>
      </div>
    </main>
  );
}
