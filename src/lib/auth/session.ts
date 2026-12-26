import config from "@payload-config";
import { headers } from "next/headers";
import type { NextResponse } from "next/server";
import { getPayload } from "payload";

import { AUTH_COOKIE_NAME, TENANT_HEADER } from "@/lib/tenant/constants";
import type { User } from "@/payload-types";

export interface AppSession {
  user: User | null;
  tenantSlug: string | null;
}

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export function setAuthCookie(response: NextResponse, token: string): void {
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  });
}

export function clearAuthCookie(response: NextResponse): void {
  response.cookies.set(AUTH_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/**
 * Resolves the authenticated Payload user and active tenant slug from request headers.
 * Must only be called in Server Components, Route Handlers, or server utilities.
 */
export async function getSession(requestHeaders?: Headers): Promise<AppSession> {
  const hdrs = requestHeaders ?? (await headers());
  const tenantSlug = hdrs.get(TENANT_HEADER) || null;
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: hdrs });

  return {
    user: (user as User | null) ?? null,
    tenantSlug,
  };
}
