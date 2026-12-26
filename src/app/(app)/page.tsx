import Link from "next/link";

import { Button } from "@/components/ui/button";
import { clientEnv } from "@/env";
import { getSession } from "@/lib/auth/session";

export default async function Home() {
  const { user, tenantSlug } = await getSession();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground sm:p-12">
      <section className="w-full max-w-xl border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-block border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
            Fase 2 · Auth &amp; Tenants
          </span>
          {tenantSlug ? (
            <span className="inline-block border-2 border-foreground bg-background px-3 py-1 font-mono text-xs font-bold uppercase">
              Subdominio: {tenantSlug}
            </span>
          ) : null}
        </div>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
          Marketplace Multivendor
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          {tenantSlug
            ? `Estás navegando dentro del contexto aislado de "${tenantSlug}".`
            : "Autenticación con Zod, cookies seguras, RBAC y resolución de subdominios lista."}
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Dominio raíz: {clientEnv.NEXT_PUBLIC_ROOT_DOMAIN}
          {user ? ` · Sesión: ${user.email}` : " · Sin sesión"}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {user ? (
            <Button
              asChild
              size="lg"
              className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            >
              <Link href="/dashboard">Ir a mi panel</Link>
            </Button>
          ) : (
            <>
              <Button
                asChild
                size="lg"
                className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <Link href="/register">Crear tienda</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
              >
                <Link href="/login">Iniciar sesión</Link>
              </Button>
            </>
          )}
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="rounded-none border-2 border-transparent font-bold hover:border-foreground"
          >
            <Link href="/trpc-check">Probar tRPC</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="rounded-none border-2 border-transparent font-bold hover:border-foreground"
          >
            <Link href="/admin">Admin CMS</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
