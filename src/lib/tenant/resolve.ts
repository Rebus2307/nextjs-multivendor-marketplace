import { RESERVED_TENANT_SLUGS, TENANT_SLUG_REGEX } from "./constants";

function stripPort(host: string): string {
  return host.trim().toLowerCase().replace(/:\d+$/, "");
}

export function isValidTenantSlug(slug: string): boolean {
  const normalized = slug.trim().toLowerCase();
  return (
    TENANT_SLUG_REGEX.test(normalized) && !RESERVED_TENANT_SLUGS.has(normalized)
  );
}

/**
 * Extracts a valid tenant slug from the request Host header.
 * Returns null for root domains, IP addresses, or reserved/invalid subdomains.
 * Examples:
 * - "tienda-a.localhost:3000" (root "localhost:3000") -> "tienda-a"
 * - "localhost:3000" (root "localhost:3000") -> null
 * - "www.midominio.com" (root "midominio.com") -> null
 */
export function resolveTenantSlug(
  hostHeader: string | null | undefined,
  rootDomain: string,
): string | null {
  if (!hostHeader) return null;

  const host = stripPort(hostHeader);
  const root = stripPort(rootDomain);

  if (!host || host === root || host === "127.0.0.1" || host === "localhost") {
    return null;
  }

  const suffix = `.${root}`;
  if (!host.endsWith(suffix)) {
    return null;
  }

  const subdomain = host.slice(0, -suffix.length);
  // Reject nested subdomains like "a.b.localhost"
  if (!subdomain || subdomain.includes(".")) {
    return null;
  }

  return isValidTenantSlug(subdomain) ? subdomain : null;
}
