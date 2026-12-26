import config from "@payload-config";
import { ArrowLeft, Tag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPayload } from "payload";
import { Suspense } from "react";

import { CatalogView } from "@/components/catalog/catalog-view";
import { CategoryMenu } from "@/components/catalog/category-menu";
import { StoreFooter } from "@/components/catalog/store-footer";
import { StoreHeader } from "@/components/catalog/store-header";
import { getSession } from "@/lib/auth/session";
import { getSubcategories } from "@/lib/catalog/format";
import { createServerCaller } from "@/trpc/server";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [{ tenantSlug }, caller, payload] = await Promise.all([
    getSession(),
    createServerCaller(),
    getPayload({ config }),
  ]);

  const [categories, categoryResult] = await Promise.all([
    caller.catalog.categories(),
    payload.find({
      collection: "categories",
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 2,
      overrideAccess: true,
    }),
  ]);

  const category = categoryResult.docs[0];
  if (!category) {
    notFound();
  }

  const subcategories = getSubcategories(category);
  const accentColor = category.color || "#FFE500";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StoreHeader />
      <CategoryMenu categories={categories} activeCategorySlug={slug} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-black uppercase underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Todo el catálogo
          </Link>
        </div>

        <section
          className="brutal-card mb-8 p-6 sm:p-8"
          style={{ backgroundColor: accentColor }}
        >
          <span className="inline-flex items-center gap-1.5 border-2 border-foreground bg-card px-2.5 py-1 font-mono text-xs font-black uppercase brutal-shadow-sm">
            <Tag className="h-3.5 w-3.5" aria-hidden="true" />
            Categoría
          </span>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight sm:text-4xl">
            {category.name}
          </h1>

          {subcategories.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {subcategories.map((child) => (
                <Link
                  key={child.id}
                  href={`/categorias/${child.slug}`}
                  className="border-2 border-foreground bg-card px-3 py-1 font-mono text-xs font-bold uppercase brutal-shadow-sm brutal-press"
                >
                  {child.name}
                </Link>
              ))}
            </div>
          ) : null}
        </section>

        <Suspense
          fallback={
            <p className="font-mono text-sm font-bold">Cargando productos...</p>
          }
        >
          <CatalogView categorySlug={slug} tenantSlug={tenantSlug} />
        </Suspense>
      </main>

      <StoreFooter />
    </div>
  );
}
