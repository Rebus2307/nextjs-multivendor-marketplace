import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { baseProcedure, createTRPCRouter, protectedProcedure } from "../init";

export const reviewsRouter = createTRPCRouter({
  /**
   * Placeholder ready for the Reviews collection in Phase 6.
   */
  listByProduct: baseProcedure
    .input(z.object({ productId: z.string().trim().min(1) }))
    .query(async ({ input }) => {
      return {
        productId: input.productId,
        docs: [],
        averageRating: null as number | null,
        totalDocs: 0,
      };
    }),

  create: protectedProcedure
    .input(
      z.object({
        productId: z.string().trim().min(1),
        rating: z.number().int().min(1).max(5),
        comment: z.string().trim().min(3).max(1000),
      }),
    )
    .mutation(async () => {
      throw new TRPCError({
        code: "NOT_IMPLEMENTED",
        message: "La creación de reseñas se habilitará en la Fase 6.",
      });
    }),
});
