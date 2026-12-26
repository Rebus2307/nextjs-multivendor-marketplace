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
 * Shared request context for tRPC v11 route handler and Server Components.
 */
export async function createTRPCContext(opts?: {
  headers?: Headers;
  req?: Request;
}): Promise<TRPCContext> {
  const hdrs = opts?.headers ?? opts?.req?.headers ?? (await nextHeaders());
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
