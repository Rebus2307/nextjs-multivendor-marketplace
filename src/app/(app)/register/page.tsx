import Link from "next/link";
import { redirect } from "next/navigation";

import { RegisterForm } from "@/components/auth/register-form";
import { clientEnv } from "@/env";
import { getSession } from "@/lib/auth/session";

export default async function RegisterPage() {
  const { user } = await getSession();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-lg border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <span className="inline-block border-2 border-foreground bg-secondary px-2.5 py-1 font-mono text-xs font-bold uppercase">
          Registro de vendedor
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight">Crea tu tienda</h1>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Al registrarte creamos automáticamente tu usuario y tu espacio multi-tenant aislado.
        </p>
        <RegisterForm rootDomain={clientEnv.NEXT_PUBLIC_ROOT_DOMAIN} />
        <div className="mt-6 border-t-2 border-foreground pt-4 text-center">
          <Link href="/" className="text-xs font-bold uppercase underline underline-offset-4">
            ← Volver al inicio
          </Link>
        </div>
      </section>
    </main>
  );
}
