import { SearchX } from "lucide-react";

import type { Product } from "@/payload-types";

import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  isLoading = false,
  emptyMessage = "No encontramos productos que coincidan con tus filtros.",
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div
        aria-label="Cargando productos"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="brutal-card h-80 animate-pulse overflow-hidden"
          >
            <div className="h-44 border-b-3 border-foreground bg-muted" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-1/3 bg-muted" />
              <div className="h-5 w-3/4 bg-muted" />
              <div className="h-4 w-1/2 bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="brutal-card flex flex-col items-center justify-center bg-card p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center border-3 border-foreground bg-primary brutal-shadow-sm">
          <SearchX className="h-7 w-7" strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-black uppercase">Sin resultados</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
