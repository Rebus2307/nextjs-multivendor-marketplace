import { z } from "zod";

import { RESERVED_TENANT_SLUGS, TENANT_SLUG_REGEX } from "@/lib/tenant/constants";

export const loginSchema = z.object({
  email: z.email("Ingresa un correo electrónico válido.").trim().toLowerCase(),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres."),
});

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "El usuario debe tener al menos 3 caracteres.")
    .max(30, "El usuario no puede superar 30 caracteres.")
    .regex(
      /^[a-z0-9-]+$/,
      "El usuario solo puede contener letras minúsculas, números y guiones.",
    ),
  email: z.email("Ingresa un correo electrónico válido.").trim().toLowerCase(),
  password: z
    .string()
    .min(8, "La contraseña debe tener al menos 8 caracteres.")
    .max(128, "La contraseña es demasiado larga."),
  storeName: z
    .string()
    .trim()
    .min(2, "El nombre de la tienda debe tener al menos 2 caracteres.")
    .max(60, "El nombre de la tienda es demasiado largo."),
  storeSlug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      TENANT_SLUG_REGEX,
      "El subdominio debe tener 3–50 caracteres (minúsculas, números y guiones, sin iniciar ni terminar con guion).",
    )
    .refine(
      (slug) => !RESERVED_TENANT_SLUGS.has(slug),
      "Ese subdominio está reservado por la plataforma.",
    ),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
