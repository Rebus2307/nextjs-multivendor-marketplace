import config from "@payload-config";
import { headers as nextHeaders } from "next/headers";
import { getPayload, type Payload } from "payload";

import { TENANT_HEADER } from "@/lib/tenant/constants";
import type { User } from "@/payload-types";

export interface TRPCContext {
  headers: Headers;
  payload: Payload;
  user: User | null;
  tenantSlug: string | null;
}

/**
 * Base request context shared by Server Components and upcoming tRPC v11 routers (Phase 3).
 */
export async function createTRPCContext(opts?: {
  headers?: Headers;
}): Promise<TRPCContext> {
  const hdrs = opts?.headers ?? (await nextHeaders());
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: hdrs });
  const tenantSlug = hdrs.get(TENANT_HEADER) || null;

  return {
    headers: hdrs,
    payload,
    user: (user as User | null) ?? null,
    tenantSlug,
  };
}
