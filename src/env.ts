import { z } from "zod";

/**
 * Public environment variables safe to expose to the browser.
 * Always access them via static `process.env.NEXT_PUBLIC_*` references so Next.js can inline them.
 */
const clientSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_ROOT_DOMAIN: z.string().min(1).default("localhost:3000"),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().min(1).optional(),
});

/**
 * Server-only environment variables. Never import `serverEnv` in Client Components.
 * Stripe variables remain optional until Phase 5.
 */
const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URI: z
    .string()
    .min(1)
    .default("mongodb://127.0.0.1:27017/payload-marketplace"),
  PAYLOAD_SECRET: z.string().min(16, "PAYLOAD_SECRET must be at least 16 characters").optional(),
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  STRIPE_WEBHOOK_SECRET: z.string().min(1).optional(),
  STRIPE_PLATFORM_FEE_PERCENT: z.coerce.number().min(0).max(100).default(10),
});

function parseClientEnv() {
  const parsed = clientSchema.safeParse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || undefined,
    NEXT_PUBLIC_ROOT_DOMAIN: process.env.NEXT_PUBLIC_ROOT_DOMAIN || undefined,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || undefined,
  });

  if (!parsed.success) {
    throw new Error(
      `Invalid public environment variables:\n${z.prettifyError(parsed.error)}`,
    );
  }

  return parsed.data;
}

function parseServerEnv() {
  if (typeof window !== "undefined") {
    throw new Error("`serverEnv` cannot be accessed on the client.");
  }

  const parsed = serverSchema.safeParse({
    NODE_ENV: process.env.NODE_ENV || undefined,
    DATABASE_URI: process.env.DATABASE_URI || undefined,
    PAYLOAD_SECRET: process.env.PAYLOAD_SECRET || undefined,
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || undefined,
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || undefined,
    STRIPE_PLATFORM_FEE_PERCENT:
      process.env.STRIPE_PLATFORM_FEE_PERCENT || undefined,
  });

  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables:\n${z.prettifyError(parsed.error)}`,
    );
  }

  return parsed.data;
}

export const clientEnv = parseClientEnv();
export const serverEnv = typeof window === "undefined" ? parseServerEnv() : (null as never);
