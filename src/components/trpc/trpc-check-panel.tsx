"use client";

import { useQuery } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { useCatalogFilters } from "@/hooks/use-catalog-filters";
import { CATALOG_SORT_VALUES } from "@/lib/catalog/filters";
import { useTRPC } from "@/trpc/client";

export function TrpcCheckPanel() {
  const trpc = useTRPC();
  const [filters, setFilters] = useCatalogFilters();

  const catalogQuery = useQuery(
    trpc.catalog.list.queryOptions({
      category: filters.category || undefined,
      search: filters.search || undefined,
      minPrice: filters.minPrice ?? undefined,
      maxPrice: filters.maxPrice ?? undefined,
      sort: filters.sort,
    }),
  );

  const vendorQuery = useQuery(
    trpc.vendor.me.queryOptions(undefined, {
      retry: false,
    }),
  );

  return (
    <div className="space-y-6">
      <div className="border-2 border-foreground bg-background p-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Filtros sincronizados con URL (nuqs)
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value || null })}
            placeholder="Buscar producto..."
            className="border-2 border-foreground bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-foreground"
          />
          <input
            type="number"
            min={0}
            value={filters.minPrice ?? ""}
            onChange={(e) =>
              setFilters({
                minPrice: e.target.value ? Number(e.target.value) : null,
              })
            }
            placeholder="Precio mín."
            className="border-2 border-foreground bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-foreground"
          />
          <select
            value={filters.sort}
            onChange={(e) =>
              setFilters({
                sort: e.target.value as (typeof CATALOG_SORT_VALUES)[number],
              })
            }
            className="border-2 border-foreground bg-card px-3 py-2 text-sm font-bold outline-none focus:ring-2 focus:ring-foreground"
          >
            <option value="newest">Más recientes</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="name-asc">Nombre: A–Z</option>
          </select>
        </div>
        <div className="mt-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setFilters({
                category: null,
                search: null,
                minPrice: null,
                maxPrice: null,
                sort: "newest",
              })
            }
            className="rounded-none border-2 border-foreground font-bold"
          >
            Limpiar filtros
          </Button>
        </div>
      </div>

      <div className="border-2 border-foreground bg-background p-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
          catalog.list (público · aislado por tenant)
        </h2>
        {catalogQuery.isLoading ? (
          <p className="mt-2 text-sm">Consultando catálogo...</p>
        ) : catalogQuery.error ? (
          <p className="mt-2 text-sm font-bold text-destructive">
            Error: {catalogQuery.error.message}
          </p>
        ) : (
          <div className="mt-2 space-y-1 font-mono text-xs">
            <p>
              Tenant activo:{" "}
              <strong>{catalogQuery.data?.tenantSlug ?? "(dominio raíz)"}</strong>
            </p>
            <p>
              Productos publicados y verificados:{" "}
              <strong>{catalogQuery.data?.totalDocs ?? 0}</strong>
            </p>
          </div>
        )}
      </div>

      <div className="border-2 border-foreground bg-background p-4">
        <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
          vendor.me (procedimiento protegido)
        </h2>
        {vendorQuery.isLoading ? (
          <p className="mt-2 text-sm">Verificando sesión...</p>
        ) : vendorQuery.error ? (
          <p className="mt-2 font-mono text-xs font-bold text-destructive">
            [{vendorQuery.error.data?.code ?? "ERROR"}] {vendorQuery.error.message}
          </p>
        ) : (
          <div className="mt-2 space-y-1 font-mono text-xs">
            <p>
              Usuario: <strong>{vendorQuery.data?.user.email}</strong>
            </p>
            <p>
              Tenants asignados:{" "}
              <strong>{vendorQuery.data?.tenants.map((t) => t.slug).join(", ") || "Ninguno"}</strong>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
