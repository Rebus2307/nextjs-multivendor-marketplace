import { Button } from "@/components/ui/button";
import { clientEnv } from "@/env";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground sm:p-12">
      <section className="w-full max-w-xl border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <span className="inline-block border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
          Fase 0 · Inicialización
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
          Marketplace Multivendor
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Base lista con Next.js 15, React 19, TypeScript, Tailwind CSS v4,
          Shadcn UI y validación de entorno con Zod.
        </p>
        <p className="mt-2 font-mono text-xs text-muted-foreground">
          Dominio raíz configurado: {clientEnv.NEXT_PUBLIC_ROOT_DOMAIN}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            size="lg"
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Shadcn UI funcionando
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
          >
            Listo para Fase 1
          </Button>
        </div>
      </section>
    </main>
  );
}
