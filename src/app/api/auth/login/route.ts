import config from "@payload-config";
import { NextResponse } from "next/server";
import { getPayload } from "payload";
import { z } from "zod";

import { loginSchema } from "@/lib/auth/schemas";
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

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Datos de inicio de sesión inválidos.",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400 },
    );
  }

  const payload = await getPayload({ config });

  try {
    const loginResult = await payload.login({
      collection: "users",
      data: parsed.data,
    });

    if (!loginResult.token || !loginResult.user) {
      return NextResponse.json(
        { error: "Credenciales inválidas." },
        { status: 401 },
      );
    }

    const response = NextResponse.json(
      {
        user: {
          id: loginResult.user.id,
          email: loginResult.user.email,
          username: loginResult.user.username ?? null,
          roles: loginResult.user.roles,
        },
      },
      { status: 200 },
    );

    setAuthCookie(response, loginResult.token);
    return response;
  } catch {
    return NextResponse.json(
      { error: "Correo o contraseña incorrectos." },
      { status: 401 },
    );
  }
}
