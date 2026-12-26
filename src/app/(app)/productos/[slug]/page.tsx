import {
  ArrowLeft,
  CheckCircle2,
  Package,
  ShoppingCart,
  Star,
  Store,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CategoryMenu } from "@/components/catalog/category-menu";
import { StoreFooter } from "@/components/catalog/store-footer";
import { StoreHeader } from "@/components/catalog/store-header";
import { Button } from "@/components/ui/button";
import {
  formatPrice,
  getCategoryObject,
  getMediaObject,
  getTenantObject,
} from "@/lib/catalog/format";
import { createServerCaller } from "@/trpc/server";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const caller = await createServerCaller();

  const [categories, product] = await Promise.all([
    caller.catalog.categories(),
    caller.catalog.bySlug({ slug }).catch(() => null),
  ]);

  if (!product) {
    notFound();
  }

  const category = getCategoryObject(product.category);
  const tenant = getTenantObject(product.tenant);
  const media = getMediaObject(product.image);
  const accentColor = category?.color || "#FFE500";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StoreHeader tenantName={tenant?.name ?? null} />
      <CategoryMenu
        categories={categories}
        activeCategorySlug={category?.slug}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase">
          <Link
            href="/"
            className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Inicio
          </Link>
          {category ? (
            <>
              <span>/</span>
              <Link
                href={`/categorias/${category.slug}`}
                className="underline-offset-4 hover:underline"
              >
                {category.name}
              </Link>
            </>
          ) : null}
          <span>/</span>
          <span className="text-muted-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div
            className="brutal-card aspect-[4/3] overflow-hidden"
            style={{ backgroundColor: accentColor }}
          >
            {media?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={media.url}
                alt={media.alt || product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center p-10">
                <div className="flex h-24 w-24 items-center justify-center border-4 border-foreground bg-card brutal-shadow">
                  <Package className="h-12 w-12" strokeWidth={2.5} aria-hidden="true" />
                </div>
                <span className="mt-4 border-2 border-foreground bg-card px-3 py-1 font-mono text-xs font-black uppercase">
                  Descarga digital
                </span>
              </div>
            )}
          </div>

          <section className="brutal-card flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {category ? (
                  <Link
                    href={`/categorias/${category.slug}`}
                    className="border-2 border-foreground px-2.5 py-0.5 font-mono text-xs font-black uppercase"
                    style={{ backgroundColor: accentColor }}
                  >
                    {category.name}
                  </Link>
                ) : null}
                <span className="inline-flex items-center gap-1 border-2 border-foreground bg-secondary px-2.5 py-0.5 font-mono text-xs font-bold uppercase">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Stripe verificado
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-black uppercase leading-tight tracking-tight sm:text-4xl">
                {product.name}
              </h1>

              {tenant ? (
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-muted-foreground">
                  <Store className="h-3.5 w-3.5" aria-hidden="true" />
                  Vendido por {tenant.name}
                </p>
              ) : null}

              <p className="mt-5 text-base leading-relaxed text-foreground/85">
                {product.description ||
                  "Recurso digital verificado listo para añadir a tu biblioteca tras completar la compra."}
              </p>
            </div>

            <div className="mt-8 space-y-4 border-t-3 border-foreground pt-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="block font-mono text-xs font-bold uppercase text-muted-foreground">
                    Precio único
                  </span>
                  <span className="text-4xl font-black tracking-tight">
                    {formatPrice(product.price)}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold uppercase text-muted-foreground">
                  USD
                </span>
              </div>

              <Button
                type="button"
                size="lg"
                disabled
                title="El carrito y checkout con Stripe Connect se habilitan en la Fase 5"
                className="w-full rounded-none border-3 border-foreground bg-primary font-black uppercase text-foreground brutal-shadow disabled:opacity-80"
              >
                <ShoppingCart className="h-5 w-5" aria-hidden="true" />
                Agregar al carrito (Fase 5)
              </Button>
              <p className="text-center font-mono text-xs text-muted-foreground">
                Checkout seguro con Stripe Connect (10% comisión de plataforma).
              </p>
            </div>
          </section>
        </div>

        <section className="brutal-card mt-10 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-primary" aria-hidden="true" />
            <h2 className="text-xl font-black uppercase">Reseñas de compradores</h2>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Las reseñas verificadas (1 a 5 estrellas) y el contenido adicional se habilitarán en la Fase 6.
          </p>
        </section>
      </main>

      <StoreFooter />
    </div>
  );
}
