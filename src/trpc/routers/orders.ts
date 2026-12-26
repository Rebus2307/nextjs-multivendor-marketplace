import { createTRPCRouter, protectedProcedure } from "../init";

export const ordersRouter = createTRPCRouter({
  /**
   * Placeholder wired to protectedProcedure until the Orders collection arrives in Phase 5.
   */
  listMine: protectedProcedure.query(async ({ ctx }) => {
    return {
      userId: ctx.user.id,
      docs: [],
      totalDocs: 0,
    };
  }),
});
