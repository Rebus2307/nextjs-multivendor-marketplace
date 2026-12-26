import { getUserTenantIds, isSuperAdmin } from "@/lib/auth/rbac";

import { createTRPCRouter, vendorProcedure } from "../init";

export const vendorRouter = createTRPCRouter({
  me: vendorProcedure.query(async ({ ctx }) => {
    const tenantIds = getUserTenantIds(ctx.user);
    const superAdmin = isSuperAdmin(ctx.user);

    const tenants = await ctx.payload.find({
      collection: "tenants",
      where: superAdmin ? {} : { id: { in: tenantIds } },
      limit: 50,
      overrideAccess: true,
    });

    return {
      user: {
        id: ctx.user.id,
        email: ctx.user.email,
        username: ctx.user.username ?? null,
        roles: ctx.user.roles,
      },
      tenants: tenants.docs.map((tenant) => ({
        id: tenant.id,
        name: tenant.name,
        slug: tenant.slug,
        stripeVerified: Boolean(tenant.stripeVerified),
      })),
    };
  }),

  listMyProducts: vendorProcedure.query(async ({ ctx }) => {
    const tenantIds = getUserTenantIds(ctx.user);
    const superAdmin = isSuperAdmin(ctx.user);

    if (!superAdmin && tenantIds.length === 0) {
      return { docs: [], totalDocs: 0 };
    }

    const products = await ctx.payload.find({
      collection: "products",
      where: superAdmin ? {} : { tenant: { in: tenantIds } },
      sort: "-createdAt",
      limit: 100,
      depth: 1,
      overrideAccess: true,
    });

    return {
      docs: products.docs,
      totalDocs: products.totalDocs,
    };
  }),
});
