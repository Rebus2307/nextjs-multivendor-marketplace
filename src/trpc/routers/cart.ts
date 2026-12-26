import { TRPCError } from "@trpc/server";
import type { Where } from "payload";
import { z } from "zod";

import { baseProcedure, createTRPCRouter } from "../init";

export const cartRouter = createTRPCRouter({
  /**
   * Validates client cart product IDs against authoritative database records
   * for the active tenant. Full checkout flow arrives in Phase 5.
   */
  validateItems: baseProcedure
    .input(
      z.object({
        productIds: z.array(z.string().trim().min(1)).max(50),
        tenantSlug: z.string().trim().min(1).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      if (input.productIds.length === 0) {
        return { items: [], subtotal: 0 };
      }

      const effectiveSlug = input.tenantSlug ?? ctx.tenantSlug;
      const where: Where = {
        id: { in: input.productIds },
        published: { equals: true },
        stripeVerified: { equals: true },
      };

      if (effectiveSlug) {
        const tenantResult = await ctx.payload.find({
          collection: "tenants",
          where: { slug: { equals: effectiveSlug } },
          limit: 1,
          overrideAccess: true,
        });
        const tenant = tenantResult.docs[0];
        if (!tenant) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Tienda no encontrada.",
          });
        }
        where.tenant = { equals: tenant.id };
      }

      const products = await ctx.payload.find({
        collection: "products",
        where,
        limit: input.productIds.length,
        depth: 1,
        overrideAccess: false,
      });

      const subtotal = products.docs.reduce((sum, p) => sum + p.price, 0);

      return {
        items: products.docs.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: p.price,
        })),
        subtotal,
      };
    }),
});
