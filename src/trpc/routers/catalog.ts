import { TRPCError } from "@trpc/server";
import type { Where } from "payload";
import { z } from "zod";

import { catalogFilterSchema, mapSortToPayload } from "@/lib/catalog/filters";

import { baseProcedure, createTRPCRouter } from "../init";

export const catalogRouter = createTRPCRouter({
  list: baseProcedure
    .input(
      catalogFilterSchema.extend({
        tenantSlug: z.string().trim().min(1).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const effectiveSlug = input.tenantSlug ?? ctx.tenantSlug;
      const where: Where = {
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
          return {
            tenantSlug: effectiveSlug,
            docs: [],
            totalDocs: 0,
            page: input.page,
            totalPages: 0,
          };
        }
        where.tenant = { equals: tenant.id };
      }

      if (input.category) {
        const categoryResult = await ctx.payload.find({
          collection: "categories",
          where: { slug: { equals: input.category } },
          limit: 1,
          overrideAccess: true,
        });
        const category = categoryResult.docs[0];
        if (!category) {
          return {
            tenantSlug: effectiveSlug ?? null,
            docs: [],
            totalDocs: 0,
            page: input.page,
            totalPages: 0,
          };
        }
        // Include direct subcategories when filtering by a parent category.
        const childrenResult = await ctx.payload.find({
          collection: "categories",
          where: { parent: { equals: category.id } },
          limit: 50,
          overrideAccess: true,
        });
        const categoryIds = [category.id, ...childrenResult.docs.map((c) => c.id)];
        where.category =
          categoryIds.length === 1
            ? { equals: category.id }
            : { in: categoryIds };
      }

      if (input.search) {
        where.name = { like: input.search };
      }

      if (input.minPrice !== undefined || input.maxPrice !== undefined) {
        where.price = {
          ...(input.minPrice !== undefined ? { greater_than_equal: input.minPrice } : {}),
          ...(input.maxPrice !== undefined ? { less_than_equal: input.maxPrice } : {}),
        };
      }

      const products = await ctx.payload.find({
        collection: "products",
        where,
        sort: mapSortToPayload(input.sort),
        page: input.page,
        limit: input.limit,
        depth: 2,
        overrideAccess: false,
      });

      return {
        tenantSlug: effectiveSlug ?? null,
        docs: products.docs,
        totalDocs: products.totalDocs,
        page: products.page ?? input.page,
        totalPages: products.totalPages,
      };
    }),

  bySlug: baseProcedure
    .input(
      z.object({
        slug: z.string().trim().min(1),
        tenantSlug: z.string().trim().min(1).optional(),
      }),
    )
    .query(async ({ ctx, input }) => {
      const effectiveSlug = input.tenantSlug ?? ctx.tenantSlug;
      const where: Where = {
        slug: { equals: input.slug },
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

      const result = await ctx.payload.find({
        collection: "products",
        where,
        limit: 1,
        depth: 2,
        overrideAccess: false,
      });

      const product = result.docs[0];
      if (!product) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Producto no encontrado.",
        });
      }

      return product;
    }),

  categories: baseProcedure.query(async ({ ctx }) => {
    const result = await ctx.payload.find({
      collection: "categories",
      where: {
        parent: { exists: false },
      },
      sort: "name",
      depth: 2,
      limit: 100,
      overrideAccess: true,
    });

    return result.docs;
  }),
});
