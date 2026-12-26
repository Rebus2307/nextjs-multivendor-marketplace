import Link from "next/link";
import { redirect } from "next/navigation";

import { LogoutButton } from "@/components/auth/logout-button";
import { Button } from "@/components/ui/button";
import { getUserTenantIds, isSuperAdmin } from "@/lib/auth/rbac";
import { getSession } from "@/lib/auth/session";

export default async function DashboardPage() {
  const { user, tenantSlug } = await getSession();

  if (!user) {
    redirect("/login");
  }

  const tenantIds = getUserTenantIds(user);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-2xl border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-block border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase">
            Sesión activa · Fase 2
          </span>
          <LogoutButton />
        </div>

        <h1 className="mt-5 text-3xl font-black tracking-tight">Panel de cuenta</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Vista protegida para verificar cookies de sesión, roles RBAC y resolución de subdominio.
        </p>

        <dl className="mt-6 grid gap-3 border-2 border-foreground bg-background p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs font-bold uppercase text-muted-foreground">Correo</dt>
            <dd className="mt-1 font-bold break-all">{user.email}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs font-bold uppercase text-muted-foreground">Usuario</dt>
            <dd className="mt-1 font-bold">{user.username ?? "—"}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs font-bold uppercase text-muted-foreground">Roles</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {user.roles.map((role) => (
                <span
                  key={role}
                  className="border-2 border-foreground bg-secondary px-2 py-0.5 font-mono text-xs font-bold"
                >
                  {role}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs font-bold uppercase text-muted-foreground">
              Subdominio detectado
            </dt>
            <dd className="mt-1 font-mono font-bold">{tenantSlug ?? "(dominio raíz)"}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-mono text-xs font-bold uppercase text-muted-foreground">
              Tenants asignados
            </dt>
            <dd className="mt-1 font-mono text-xs">
              {tenantIds.length > 0 ? tenantIds.join(", ") : "Ninguno"}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)]"
          >
            <Link href="/admin-check">
              {isSuperAdmin(user) ? "Probar ruta Super Admin" : "Verificar bloqueo RBAC"}
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)]"
          >
            <Link href="/admin">Ir a Payload Admin</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className="rounded-none border-2 border-transparent font-bold hover:border-foreground"
          >
            <Link href="/">← Inicio</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
