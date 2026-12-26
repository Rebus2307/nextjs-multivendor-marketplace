"use client";

import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCatalogFilters } from "@/hooks/use-catalog-filters";
import type { CatalogSort } from "@/lib/catalog/filters";

interface FiltersProps {
  totalResults?: number;
}

/**
 * URL-synced catalog filters powered by nuqs.
 * Marked "use client" for live query param state updates without page reloads.
 */
export function Filters({ totalResults }: FiltersProps) {
  const [filters, setFilters] = useCatalogFilters();
  const hasActiveFilters = Boolean(
    filters.search ||
      filters.minPrice !== null ||
      filters.maxPrice !== null ||
      filters.sort !== "newest",
  );

  return (
    <aside
      aria-label="Filtros de productos"
      className="brutal-card h-fit p-4 sm:p-5"
    >
      <div className="flex items-center justify-between border-b-3 border-foreground pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
          <h2 className="text-sm font-black uppercase tracking-wider">Filtros</h2>
        </div>
        {typeof totalResults === "number" ? (
          <span className="border-2 border-foreground bg-primary px-2 py-0.5 font-mono text-xs font-black">
            {totalResults}
          </span>
        ) : null}
      </div>

      <div className="mt-4 space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="catalog-search"
            className="block font-mono text-xs font-bold uppercase"
          >
            Buscar
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value || null })}
              placeholder="Ej. UI Kit, Plantilla..."
              className="w-full border-2 border-foreground bg-background py-2 pl-9 pr-3 text-sm font-medium outline-none focus:bg-card"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block font-mono text-xs font-bold uppercase">
            Rango de precio (USD)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={0}
              aria-label="Precio mínimo"
              value={filters.minPrice ?? ""}
              onChange={(e) =>
                setFilters({
                  minPrice: e.target.value ? Number(e.target.value) : null,
                })
              }
              placeholder="Mín."
              className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm outline-none focus:bg-card"
            />
            <input
              type="number"
              min={0}
              aria-label="Precio máximo"
              value={filters.maxPrice ?? ""}
              onChange={(e) =>
                setFilters({
                  maxPrice: e.target.value ? Number(e.target.value) : null,
                })
              }
              placeholder="Máx."
              className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm outline-none focus:bg-card"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="catalog-sort"
            className="block font-mono text-xs font-bold uppercase"
          >
            Ordenar por
          </label>
          <select
            id="catalog-sort"
            value={filters.sort}
            onChange={(e) =>
              setFilters({ sort: e.target.value as CatalogSort })
            }
            className="w-full cursor-pointer border-2 border-foreground bg-background px-3 py-2 text-sm font-bold outline-none focus:bg-card"
          >
            <option value="newest">Más recientes</option>
            <option value="price-asc">Precio: menor a mayor</option>
            <option value="price-desc">Precio: mayor a menor</option>
            <option value="name-asc">Nombre: A–Z</option>
          </select>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={!hasActiveFilters}
          onClick={() =>
            setFilters({
              search: null,
              minPrice: null,
              maxPrice: null,
              sort: "newest",
            })
          }
          className="w-full rounded-none border-2 border-foreground bg-background font-black uppercase brutal-shadow-sm brutal-press disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Limpiar filtros
        </Button>
      </div>
    </aside>
  );
}
