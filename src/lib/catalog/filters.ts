import { z } from "zod";

export const CATALOG_SORT_VALUES = [
  "newest",
  "price-asc",
  "price-desc",
  "name-asc",
] as const;

export type CatalogSort = (typeof CATALOG_SORT_VALUES)[number];

export const catalogFilterSchema = z.object({
  category: z.string().trim().min(1).optional(),
  search: z.string().trim().max(100).optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  sort: z.enum(CATALOG_SORT_VALUES).default("newest"),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(48).default(12),
});

export type CatalogFilterInput = z.infer<typeof catalogFilterSchema>;

export function mapSortToPayload(sort: CatalogSort): string {
  switch (sort) {
    case "price-asc":
      return "price";
    case "price-desc":
      return "-price";
    case "name-asc":
      return "name";
    case "newest":
    default:
      return "-createdAt";
  }
}
