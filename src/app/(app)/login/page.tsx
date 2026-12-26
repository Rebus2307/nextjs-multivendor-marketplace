import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/auth/login-form";
import { getSession } from "@/lib/auth/session";

export default async function LoginPage() {
  const { user, tenantSlug } = await getSession();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-md border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <div className="mb-6 flex items-center justify-between gap-2">
          <span className="inline-block border-2 border-foreground bg-secondary px-2.5 py-1 font-mono text-xs font-bold uppercase">
            Acceso
          </span>
          {tenantSlug ? (
            <span className="font-mono text-xs font-bold text-muted-foreground">
              Tienda: {tenantSlug}
            </span>
          ) : null}
        </div>
        <h1 className="text-3xl font-black tracking-tight">Iniciar sesión</h1>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Accede con tu cuenta de vendedor, comprador o super-admin.
        </p>
        <LoginForm />
        <div className="mt-6 border-t-2 border-foreground pt-4 text-center">
          <Link href="/" className="text-xs font-bold uppercase underline underline-offset-4">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}
