import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";

import { canAccessAnyRole } from "@/lib/auth/rbac";

import type { TRPCContext } from "./context";

const t = initTRPC.context<TRPCContext>().create({
  transformer: superjson,
});

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({
      code: "UNAUTHORIZED",
      message: "Debes iniciar sesión para realizar esta acción.",
    });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const vendorProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (!canAccessAnyRole(ctx.user, ["vendor", "super-admin"])) {
    throw new TRPCError({
      code: "FORBIDDEN",
      message: "Solo vendedores o administradores pueden acceder a este recurso.",
    });
  }

  return next({ ctx });
});
