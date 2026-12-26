"use client";

import {
  parseAsFloat,
  parseAsString,
  parseAsStringLiteral,
  useQueryStates,
} from "nuqs";

import { CATALOG_SORT_VALUES } from "@/lib/catalog/filters";

export const catalogFilterParsers = {
  category: parseAsString.withDefault(""),
  search: parseAsString.withDefault(""),
  minPrice: parseAsFloat,
  maxPrice: parseAsFloat,
  sort: parseAsStringLiteral(CATALOG_SORT_VALUES).withDefault("newest"),
};

/**
 * Syncs catalog filters with URL search params using nuqs.
 */
export function useCatalogFilters() {
  return useQueryStates(catalogFilterParsers, {
    shallow: true,
    history: "replace",
  });
}
