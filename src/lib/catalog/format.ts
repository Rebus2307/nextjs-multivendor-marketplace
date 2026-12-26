import type { Category, Media, Product, Tenant } from "@/payload-types";

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);
}

export function getCategoryObject(
  category: Product["category"],
): Category | null {
  if (!category || typeof category === "string") return null;
  return category;
}

export function getTenantObject(tenant: Product["tenant"]): Tenant | null {
  if (!tenant || typeof tenant === "string") return null;
  return tenant;
}

export function getMediaObject(image: Product["image"]): Media | null {
  if (!image || typeof image === "string") return null;
  return image;
}

export function getSubcategories(category: Category): Category[] {
  const docs = category.subcategories?.docs;
  if (!Array.isArray(docs)) return [];
  return docs.filter((doc): doc is Category => typeof doc === "object" && doc !== null);
}
