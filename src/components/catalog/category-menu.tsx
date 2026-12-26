"use client";

import { ChevronDown, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { getSubcategories } from "@/lib/catalog/format";
import type { Category } from "@/payload-types";

interface CategoryMenuProps {
  categories: Category[];
  activeCategorySlug?: string;
}

/**
 * Interactive category bar with expandable subcategory dropdowns.
 * Marked "use client" for dropdown open/close state and keyboard navigation.
 */
export function CategoryMenu({
  categories,
  activeCategorySlug,
}: CategoryMenuProps) {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  return (
    <nav
      aria-label="Categorías del catálogo"
      className="border-b-4 border-foreground bg-card"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className={`inline-flex items-center gap-1.5 border-2 border-foreground px-3 py-1.5 text-xs font-black uppercase tracking-wide transition-transform hover:-translate-y-0.5 ${
            !activeCategorySlug
              ? "bg-foreground text-card brutal-shadow-sm"
              : "bg-background text-foreground"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
          Todo
        </Link>

        {categories.map((category) => {
          const children = getSubcategories(category);
          const isOpen = openSlug === category.slug;
          const isActive =
            activeCategorySlug === category.slug ||
            children.some((child) => child.slug === activeCategorySlug);
          const badgeColor = category.color || "#FFE500";

          return (
            <div
              key={category.id}
              className="relative"
              onMouseEnter={() => children.length > 0 && setOpenSlug(category.slug)}
              onMouseLeave={() => setOpenSlug(null)}
            >
              <div className="flex items-stretch">
                <Link
                  href={`/categorias/${category.slug}`}
                  style={isActive ? { backgroundColor: badgeColor } : undefined}
                  className={`inline-flex items-center border-2 border-foreground px-3 py-1.5 text-xs font-black uppercase tracking-wide transition-transform hover:-translate-y-0.5 ${
                    isActive
                      ? "text-foreground brutal-shadow-sm"
                      : "bg-background text-foreground"
                  }`}
                >
                  <span
                    className="mr-1.5 inline-block h-2.5 w-2.5 border border-foreground"
                    style={{ backgroundColor: badgeColor }}
                    aria-hidden="true"
                  />
                  {category.name}
                </Link>

                {children.length > 0 ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Desplegar subcategorías de ${category.name}`}
                    onClick={() =>
                      setOpenSlug((current) =>
                        current === category.slug ? null : category.slug,
                      )
                    }
                    className="inline-flex items-center border-2 border-l-0 border-foreground bg-background px-1.5 hover:bg-primary"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ) : null}
              </div>

              {children.length > 0 && isOpen ? (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-1 min-w-48 border-3 border-foreground bg-card p-1.5 brutal-shadow"
                >
                  <Link
                    role="menuitem"
                    href={`/categorias/${category.slug}`}
                    onClick={() => setOpenSlug(null)}
                    className="block border-2 border-transparent px-3 py-2 text-xs font-black uppercase hover:border-foreground hover:bg-primary"
                  >
                    Ver todo en {category.name}
                  </Link>
                  {children.map((child) => (
                    <Link
                      key={child.id}
                      role="menuitem"
                      href={`/categorias/${child.slug}`}
                      onClick={() => setOpenSlug(null)}
                      className={`block border-2 px-3 py-2 text-xs font-bold hover:border-foreground hover:bg-secondary ${
                        activeCategorySlug === child.slug
                          ? "border-foreground bg-secondary"
                          : "border-transparent"
                      }`}
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
