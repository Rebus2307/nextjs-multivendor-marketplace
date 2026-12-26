import { getPayload } from "payload";

import config from "../src/payload.config";

async function ensureTenant(
  payload: Awaited<ReturnType<typeof getPayload>>,
  data: { name: string; slug: string; stripeVerified: boolean },
) {
  const existing = await payload.find({
    collection: "tenants",
    where: { slug: { equals: data.slug } },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    return existing.docs[0];
  }

  return payload.create({
    collection: "tenants",
    data,
    overrideAccess: true,
  });
}

async function ensureCategory(
  payload: Awaited<ReturnType<typeof getPayload>>,
  data: { name: string; slug: string; color?: string; parent?: string },
) {
  const existing = await payload.find({
    collection: "categories",
    where: { slug: { equals: data.slug } },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    return existing.docs[0];
  }

  return payload.create({
    collection: "categories",
    data,
    overrideAccess: true,
  });
}

async function ensureProduct(
  payload: Awaited<ReturnType<typeof getPayload>>,
  data: {
    name: string;
    slug: string;
    description: string;
    price: number;
    category: string;
    tenant: string;
    published: boolean;
    stripeVerified: boolean;
  },
) {
  const existing = await payload.find({
    collection: "products",
    where: {
      slug: { equals: data.slug },
      tenant: { equals: data.tenant },
    },
    limit: 1,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    return existing.docs[0];
  }

  return payload.create({
    collection: "products",
    data,
    overrideAccess: true,
  });
}

async function run() {
  const payload = await getPayload({ config });

  const [tiendaA, tiendaB] = await Promise.all([
    ensureTenant(payload, {
      name: "Tienda A Studio",
      slug: "tienda-a",
      stripeVerified: true,
    }),
    ensureTenant(payload, {
      name: "Tienda B Audio",
      slug: "tienda-b",
      stripeVerified: true,
    }),
  ]);

  const diseno = await ensureCategory(payload, {
    name: "Diseño",
    slug: "diseno",
    color: "#FFE500",
  });
  const codigo = await ensureCategory(payload, {
    name: "Código",
    slug: "codigo",
    color: "#90D8FF",
  });
  const audio = await ensureCategory(payload, {
    name: "Audio",
    slug: "audio",
    color: "#FF90E8",
  });

  const [uiKits, iconos, plantillas, cursos, samples, sfx] = await Promise.all([
    ensureCategory(payload, {
      name: "UI Kits",
      slug: "ui-kits",
      color: "#FFE500",
      parent: diseno.id,
    }),
    ensureCategory(payload, {
      name: "Iconos",
      slug: "iconos",
      color: "#FFB347",
      parent: diseno.id,
    }),
    ensureCategory(payload, {
      name: "Plantillas Web",
      slug: "plantillas-web",
      color: "#90D8FF",
      parent: codigo.id,
    }),
    ensureCategory(payload, {
      name: "Mini Cursos",
      slug: "mini-cursos",
      color: "#98F5B1",
      parent: codigo.id,
    }),
    ensureCategory(payload, {
      name: "Sample Packs",
      slug: "sample-packs",
      color: "#FF90E8",
      parent: audio.id,
    }),
    ensureCategory(payload, {
      name: "Efectos SFX",
      slug: "efectos-sfx",
      color: "#FF90E8",
      parent: audio.id,
    }),
  ]);

  await Promise.all([
    ensureProduct(payload, {
      name: "Kit Neo-Brutalista Figma",
      slug: "kit-neo-brutalista-figma",
      description:
        "Más de 120 componentes listos para dashboards, e-commerce y landing pages con bordes gruesos y alto contraste.",
      price: 29,
      category: uiKits.id,
      tenant: tiendaA.id,
      published: true,
      stripeVerified: true,
    }),
    ensureProduct(payload, {
      name: "Pack 400 Iconos Bold SVG",
      slug: "pack-400-iconos-bold-svg",
      description:
        "Iconos vectoriales optimizados con trazo de 2.5px ideales para interfaces modernas y productos digitales.",
      price: 15,
      category: iconos.id,
      tenant: tiendaA.id,
      published: true,
      stripeVerified: true,
    }),
    ensureProduct(payload, {
      name: "Starter SaaS Next.js 15",
      slug: "starter-saas-nextjs-15",
      description:
        "Arquitectura completa con App Router, Tailwind CSS v4, autenticación y panel administrativo listo para escalar.",
      price: 49,
      category: plantillas.id,
      tenant: tiendaA.id,
      published: true,
      stripeVerified: true,
    }),
    ensureProduct(payload, {
      name: "Producto Borrador (No público)",
      slug: "producto-borrador-oculto",
      description:
        "Este producto tiene stripeVerified=false y no debe aparecer en el catálogo público.",
      price: 99,
      category: cursos.id,
      tenant: tiendaA.id,
      published: true,
      stripeVerified: false,
    }),
    ensureProduct(payload, {
      name: "Lo-Fi Beats Vol. 1",
      slug: "lofi-beats-vol-1",
      description:
        "Colección de 40 loops libres de regalías en WAV 24-bit listos para videos, podcasts y videojuegos.",
      price: 24,
      category: samples.id,
      tenant: tiendaB.id,
      published: true,
      stripeVerified: true,
    }),
    ensureProduct(payload, {
      name: "SFX UI Pack Retro",
      slug: "sfx-ui-pack-retro",
      description:
        "85 sonidos cortos de clics, alertas y transiciones diseñados para apps web y juegos indie.",
      price: 12,
      category: sfx.id,
      tenant: tiendaB.id,
      published: true,
      stripeVerified: true,
    }),
    ensureProduct(payload, {
      name: "Guía Práctica TypeScript Estricto",
      slug: "guia-typescript-estricto",
      description:
        "Ejercicios paso a paso para dominar genéricos, inferencia y validación en proyectos reales.",
      price: 19,
      category: cursos.id,
      tenant: tiendaB.id,
      published: true,
      stripeVerified: true,
    }),
  ]);

  console.log("SEED_DEV_OK: tenants=2 categories=9 products=7 (1 hidden)");
  process.exit(0);
}

run().catch((err) => {
  console.error("SEED_DEV_ERROR:", err);
  process.exit(1);
});
