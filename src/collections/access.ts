export type Role = "super-admin" | "vendor" | "user";

type UserWithRoles = {
  id?: string | number;
  roles?: ReadonlyArray<string> | null;
} | null | undefined;

export function hasRole(user: UserWithRoles, role: Role): boolean {
  return Boolean(Array.isArray(user?.roles) && user.roles.includes(role));
}

export function isSuperAdmin(user: UserWithRoles): boolean {
  return hasRole(user, "super-admin");
}
