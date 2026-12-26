import type { Tenant, User } from "@/payload-types";
import { hasRole, isSuperAdmin, type Role } from "@/collections/access";

export { hasRole, isSuperAdmin, type Role };

type MaybeUser = Pick<User, "id" | "roles" | "tenants"> | null | undefined;

export function isVendor(user: MaybeUser): boolean {
  return hasRole(user, "vendor");
}

export function getUserTenantIds(user: MaybeUser): string[] {
  if (!user?.tenants) return [];

  return user.tenants
    .map((entry) => {
      if (typeof entry.tenant === "string") return entry.tenant;
      if (entry.tenant && typeof entry.tenant === "object") {
        return (entry.tenant as Tenant).id;
      }
      return null;
    })
    .filter((id): id is string => Boolean(id));
}

export function hasTenantAccess(user: MaybeUser, tenantId: string): boolean {
  if (!user) return false;
  if (isSuperAdmin(user)) return true;
  return getUserTenantIds(user).includes(tenantId);
}

export function canAccessAnyRole(
  user: MaybeUser,
  allowedRoles: ReadonlyArray<Role>,
): boolean {
  if (!user) return false;
  return allowedRoles.some((role) => hasRole(user, role));
}

export function requireRole(
  user: MaybeUser,
  allowedRoles: ReadonlyArray<Role>,
): asserts user is NonNullable<MaybeUser> {
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  if (!canAccessAnyRole(user, allowedRoles)) {
    throw new Error("FORBIDDEN");
  }
}
