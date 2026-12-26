import { ArrowUpRight, Package } from "lucide-react";
import Link from "next/link";

import {
  formatPrice,
  getCategoryObject,
  getMediaObject,
  getTenantObject,
} from "@/lib/catalog/format";
import type { Product } from "@/payload-types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const category = getCategoryObject(product.category);
  const tenant = getTenantObject(product.tenant);
  const media = getMediaObject(product.image);
  const accentColor = category?.color || "#FFE500";

  return (
    <article className="brutal-card brutal-press flex h-full flex-col overflow-hidden">
      <Link
        href={`/productos/${product.slug}`}
        className="group relative block aspect-[4/3] w-full overflow-hidden border-b-3 border-foreground"
        style={{ backgroundColor: accentColor }}
      >
        {media?.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.url}
            alt={media.alt || product.name}
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-foreground">
            <div className="flex h-16 w-16 items-center justify-center border-3 border-foreground bg-card brutal-shadow-sm">
              <Package className="h-8 w-8" strokeWidth={2.5} aria-hidden="true" />
            </div>
            <span className="mt-3 border-2 border-foreground bg-card px-2 py-0.5 font-mono text-[10px] font-black uppercase">
              Producto digital
            </span>
          </div>
        )}

        {category ? (
          <span className="absolute left-3 top-3 border-2 border-foreground bg-card px-2 py-0.5 font-mono text-[10px] font-black uppercase brutal-shadow-sm">
            {category.name}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {tenant ? (
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            {tenant.name}
          </p>
        ) : null}

        <h3 className="mt-1 text-lg font-black leading-snug tracking-tight">
          <Link
            href={`/productos/${product.slug}`}
            className="hover:underline hover:underline-offset-4"
          >
            {product.name}
          </Link>
        </h3>

        {product.description ? (
          <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
        ) : null}

        <div className="mt-auto flex items-center justify-between gap-2 border-t-2 border-foreground pt-3 mt-4">
          <span className="border-2 border-foreground bg-secondary px-2.5 py-1 font-mono text-sm font-black brutal-shadow-sm">
            {formatPrice(product.price)}
          </span>

          <Link
            href={`/productos/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-black uppercase underline-offset-4 hover:underline"
          >
            Ver detalle
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
