import config from "@payload-config";
import { NextResponse } from "next/server";
import { getPayload } from "payload";
import { z } from "zod";

import { registerSchema } from "@/lib/auth/schemas";
import { setAuthCookie } from "@/lib/auth/session";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud no es JSON válido." },
      { status: 400 },
    );
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Datos de registro inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  const { email, password, username, storeName, storeSlug } = parsed.data;
  const payload = await getPayload({ config });

  const [existingEmail, existingUsername, existingTenant] = await Promise.all([
    payload.find({
      collection: "users",
      where: { email: { equals: email } },
      limit: 1,
      overrideAccess: true,
    }),
    payload.find({
      collection: "users",
      where: { username: { equals: username } },
      limit: 1,
      overrideAccess: true,
    }),
    payload.find({
      collection: "tenants",
      where: { slug: { equals: storeSlug } },
      limit: 1,
      overrideAccess: true,
    }),
  ]);

  if (existingEmail.totalDocs > 0) {
    return NextResponse.json(
      { error: "Ya existe una cuenta registrada con ese correo." },
      { status: 409 },
    );
  }

  if (existingUsername.totalDocs > 0) {
    return NextResponse.json(
      { error: "Ese nombre de usuario ya está en uso." },
      { status: 409 },
    );
  }

  if (existingTenant.totalDocs > 0) {
    return NextResponse.json(
      { error: "Ese subdominio de tienda ya está ocupado." },
      { status: 409 },
    );
  }

  let createdTenantId: string | null = null;

  try {
    const tenant = await payload.create({
      collection: "tenants",
      data: {
        name: storeName,
        slug: storeSlug,
        stripeVerified: false,
      },
      overrideAccess: true,
    });
    createdTenantId = tenant.id;

    await payload.create({
      collection: "users",
      data: {
        email,
        password,
        username,
        roles: ["vendor"],
        tenants: [{ tenant: tenant.id }],
      },
      overrideAccess: true,
    });

    const loginResult = await payload.login({
      collection: "users",
      data: { email, password },
    });

    if (!loginResult.token || !loginResult.user) {
      return NextResponse.json(
        { error: "Cuenta creada, pero no se pudo iniciar sesión automáticamente." },
        { status: 500 },
      );
    }

    const response = NextResponse.json(
      {
        user: {
          id: loginResult.user.id,
          email: loginResult.user.email,
          username: loginResult.user.username ?? username,
          roles: loginResult.user.roles,
        },
        tenant: {
          id: tenant.id,
          name: tenant.name,
          slug: tenant.slug,
          stripeVerified: Boolean(tenant.stripeVerified),
        },
      },
      { status: 201 },
    );

    setAuthCookie(response, loginResult.token);
    return response;
  } catch (error) {
    // Roll back the tenant if user creation fails so we don't leave orphan records.
    if (createdTenantId) {
      await payload
        .delete({
          collection: "tenants",
          id: createdTenantId,
          overrideAccess: true,
        })
        .catch(() => undefined);
    }

    console.error("Register error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json(
      { error: "No fue posible completar el registro." },
      { status: 500 },
    );
  }
}
