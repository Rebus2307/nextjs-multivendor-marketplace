import type { CollectionConfig } from "payload";

import { isSuperAdmin } from "./access";

export const Tenants: CollectionConfig = {
  slug: "tenants",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "stripeVerified", "updatedAt"],
  },
  access: {
    read: () => true,
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req }) => isSuperAdmin(req.user),
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          "Identificador del subdominio de la tienda (ejemplo: tienda-a).",
      },
    },
    {
      name: "domain",
      type: "text",
      admin: {
        description: "Dominio personalizado opcional (ejemplo: mitienda.com).",
      },
    },
    {
      name: "stripeAccountId",
      type: "text",
      access: {
        read: ({ req }) => isSuperAdmin(req.user),
        update: ({ req }) => isSuperAdmin(req.user),
      },
      admin: {
        description: "ID de cuenta Stripe Connect (modo test).",
      },
    },
    {
      name: "stripeVerified",
      type: "checkbox",
      defaultValue: false,
      index: true,
      admin: {
        description:
          "Debe ser true para permitir publicar productos de esta tienda.",
      },
    },
  ],
};
