export const TENANT_HEADER = "x-tenant-slug";
export const AUTH_COOKIE_NAME = "payload-token";

export const RESERVED_TENANT_SLUGS = new Set([
  "www",
  "admin",
  "api",
  "app",
  "assets",
  "auth",
  "carrito",
  "checkout",
  "dashboard",
  "library",
  "login",
  "mail",
  "media",
  "register",
  "root",
  "static",
  "stripe",
  "support",
]);

export const TENANT_SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,48}[a-z0-9])?$/;
