import Link from "next/link";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { isSuperAdmin } from "@/lib/auth/rbac";
import { getSession } from "@/lib/auth/session";

export default async function AdminCheckPage() {
  const { user } = await getSession();

  if (!user) {
    redirect("/login");
  }

  const allowed = isSuperAdmin(user);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-lg border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <span
          className={`inline-block border-2 border-foreground px-3 py-1 font-mono text-xs font-bold uppercase ${
            allowed ? "bg-secondary" : "bg-destructive/15 text-destructive"
          }`}
        >
          {allowed ? "200 · Acceso permitido" : "403 · Acceso denegado"}
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight">
          {allowed ? "Zona Super Admin" : "Permisos insuficientes"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {allowed
            ? `Hola ${user.email}, tu rol super-admin está verificado en el servidor.`
            : `Tu cuenta (${user.roles.join(", ")}) no tiene permiso para acceder a recursos de super-admin.`}
        </p>
        <div className="mt-6">
          <Button
            asChild
            variant="outline"
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)]"
          >
            <Link href="/dashboard">← Volver al panel</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
