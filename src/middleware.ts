import { NextRequest, NextResponse } from "next/server";

import { TENANT_HEADER } from "@/lib/tenant/constants";
import { resolveTenantSlug } from "@/lib/tenant/resolve";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN || "localhost:3000";

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  // Always strip client-supplied tenant headers to prevent spoofing.
  requestHeaders.delete(TENANT_HEADER);

  const tenantSlug = resolveTenantSlug(request.headers.get("host"), ROOT_DOMAIN);
  if (tenantSlug) {
    requestHeaders.set(TENANT_HEADER, tenantSlug);
  }

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  if (tenantSlug) {
    response.headers.set(TENANT_HEADER, tenantSlug);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
