"use client";

import { useQuery } from "@tanstack/react-query";

import { useCatalogFilters } from "@/hooks/use-catalog-filters";
import { useTRPC } from "@/trpc/client";

import { Filters } from "./filters";
import { ProductGrid } from "./product-grid";

interface CatalogViewProps {
  categorySlug?: string;
  tenantSlug?: string | null;
}

/**
 * Interactive catalog section connecting nuqs URL filters with tRPC catalog.list.
 * Marked "use client" to refetch without full-page reloads as filters change.
 */
export function CatalogView({ categorySlug, tenantSlug }: CatalogViewProps) {
  const trpc = useTRPC();
  const [filters] = useCatalogFilters();

  const query = useQuery(
    trpc.catalog.list.queryOptions({
      category: categorySlug || filters.category || undefined,
      search: filters.search || undefined,
      minPrice: filters.minPrice ?? undefined,
      maxPrice: filters.maxPrice ?? undefined,
      sort: filters.sort,
      tenantSlug: tenantSlug || undefined,
    }),
  );

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[260px_1fr]">
      <Filters totalResults={query.data?.totalDocs} />

      <div>
        {query.error ? (
          <div
            role="alert"
            className="brutal-card border-destructive bg-destructive/10 p-6 text-sm font-bold text-destructive"
          >
            Error al cargar el catálogo: {query.error.message}
          </div>
        ) : (
          <ProductGrid
            products={query.data?.docs ?? []}
            isLoading={query.isLoading}
            emptyMessage={
              tenantSlug
                ? `La tienda "${tenantSlug}" aún no tiene productos publicados y verificados que coincidan con estos filtros.`
                : "No encontramos productos publicados y verificados con esos filtros."
            }
          />
        )}
      </div>
    </div>
  );
}
