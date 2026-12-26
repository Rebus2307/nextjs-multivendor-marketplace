import { Sparkles, Store } from "lucide-react";
import { Suspense } from "react";

import { CatalogView } from "@/components/catalog/catalog-view";
import { CategoryMenu } from "@/components/catalog/category-menu";
import { StoreFooter } from "@/components/catalog/store-footer";
import { StoreHeader } from "@/components/catalog/store-header";
import { getSession } from "@/lib/auth/session";
import { createServerCaller } from "@/trpc/server";
import config from "@payload-config";
import { getPayload } from "payload";

export default async function Home() {
  const [{ tenantSlug }, caller] = await Promise.all([
    getSession(),
    createServerCaller(),
  ]);

  const categories = await caller.catalog.categories();

  let tenantName: string | null = null;
  if (tenantSlug) {
    const payload = await getPayload({ config });
    const tenantResult = await payload.find({
      collection: "tenants",
      where: { slug: { equals: tenantSlug } },
      limit: 1,
      overrideAccess: true,
    });
    tenantName = tenantResult.docs[0]?.name ?? null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StoreHeader tenantName={tenantName} />
      <CategoryMenu categories={categories} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <section
          className="brutal-card mb-8 overflow-hidden p-6 sm:p-8"
          style={{
            backgroundColor: tenantSlug ? "var(--neo-blue)" : "var(--neo-yellow)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 border-2 border-foreground bg-card px-2.5 py-1 font-mono text-xs font-black uppercase brutal-shadow-sm">
              {tenantSlug ? (
                <>
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  Tienda aislada
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Marketplace Multi-Tenant
                </>
              )}
            </span>
            {tenantSlug ? (
              <span className="border-2 border-foreground bg-secondary px-2.5 py-1 font-mono text-xs font-bold uppercase">
                {tenantSlug}.localhost
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 max-w-2xl text-3xl font-black uppercase leading-none tracking-tight sm:text-5xl">
            {tenantName
              ? `Bienvenido a ${tenantName}`
              : tenantSlug
                ? `Catálogo de ${tenantSlug}`
                : "Recursos digitales sin rodeos."}
          </h1>
          <p className="mt-3 max-w-xl text-base font-medium text-foreground/85 sm:text-lg">
            {tenantSlug
              ? "Explora los productos verificados de esta tienda. Filtra por precio, busca al instante o navega por categoría."
              : "Descubre plantillas, kits UI, audio y cursos de creadores verificados. Cada vendedor opera en su propia tienda."}
          </p>
        </section>

        <Suspense
          fallback={
            <p className="font-mono text-sm font-bold">Cargando catálogo...</p>
          }
        >
          <CatalogView tenantSlug={tenantSlug} />
        </Suspense>
      </main>

      <StoreFooter />
    </div>
  );
}
