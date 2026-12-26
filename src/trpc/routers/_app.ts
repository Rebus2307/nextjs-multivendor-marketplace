import { createTRPCRouter } from "../init";
import { cartRouter } from "./cart";
import { catalogRouter } from "./catalog";
import { ordersRouter } from "./orders";
import { reviewsRouter } from "./reviews";
import { vendorRouter } from "./vendor";

export const appRouter = createTRPCRouter({
  catalog: catalogRouter,
  cart: cartRouter,
  orders: ordersRouter,
  reviews: reviewsRouter,
  vendor: vendorRouter,
});

export type AppRouter = typeof appRouter;
