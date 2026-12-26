import type { CollectionConfig } from "payload";

import { isSuperAdmin } from "./access";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "roles", "updatedAt"],
  },
  access: {
    read: ({ req }) => {
      if (!req.user) return false;
      if (isSuperAdmin(req.user)) return true;
      return {
        id: {
          equals: req.user.id,
        },
      };
    },
    create: ({ req }) => isSuperAdmin(req.user),
    update: ({ req, id }) => isSuperAdmin(req.user) || req.user?.id === id,
    delete: ({ req }) => isSuperAdmin(req.user),
  },
  fields: [
    {
      name: "username",
      type: "text",
      unique: true,
      index: true,
    },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      required: true,
      defaultValue: ["user"],
      saveToJWT: true,
      access: {
        create: ({ req }) => isSuperAdmin(req.user),
        update: ({ req }) => isSuperAdmin(req.user),
      },
      options: [
        { label: "Super Admin", value: "super-admin" },
        { label: "Vendor", value: "vendor" },
        { label: "User", value: "user" },
      ],
    },
  ],
};
