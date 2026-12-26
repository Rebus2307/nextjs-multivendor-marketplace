import Link from "next/link";
import { Suspense } from "react";

import { TrpcCheckPanel } from "@/components/trpc/trpc-check-panel";
import { Button } from "@/components/ui/button";

export default function TrpcCheckPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-6 text-foreground">
      <section className="w-full max-w-2xl border-4 border-foreground bg-card p-8 shadow-[8px_8px_0_0_var(--foreground)]">
        <span className="inline-block border-2 border-foreground bg-secondary px-3 py-1 font-mono text-xs font-bold uppercase">
          Fase 3 · Verificación tRPC v11 + nuqs
        </span>
        <h1 className="mt-4 text-3xl font-black tracking-tight">
          Diagnóstico tRPC y filtros URL
        </h1>
        <p className="mt-2 mb-6 text-sm text-muted-foreground">
          Prueba en vivo el aislamiento por subdominio, la persistencia de filtros con nuqs y la protección de procedimientos.
        </p>

        <Suspense fallback={<p className="text-sm">Cargando panel...</p>}>
          <TrpcCheckPanel />
        </Suspense>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            asChild
            variant="outline"
            className="rounded-none border-2 border-foreground font-bold shadow-[4px_4px_0_0_var(--foreground)]"
          >
            <Link href="/">← Inicio</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
