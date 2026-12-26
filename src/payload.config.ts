import path from "path";
import { fileURLToPath } from "url";

import { mongooseAdapter } from "@payloadcms/db-mongodb";
import { multiTenantPlugin } from "@payloadcms/plugin-multi-tenant";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { isSuperAdmin } from "./collections/access";
import { Categories } from "./collections/Categories";
import { Media } from "./collections/Media";
import { Products } from "./collections/Products";
import { Tenants } from "./collections/Tenants";
import { Users } from "./collections/Users";
import { serverEnv } from "./env";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Tenants, Media, Categories, Products],
  editor: lexicalEditor(),
  secret: serverEnv.PAYLOAD_SECRET ?? "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: mongooseAdapter({
    url: serverEnv.DATABASE_URI,
  }),
  sharp,
  plugins: [
    multiTenantPlugin({
      tenantsSlug: "tenants",
      collections: {
        products: {},
        media: {},
      },
      tenantsArrayField: {
        includeDefaultField: true,
      },
      userHasAccessToAllTenants: (user) => isSuperAdmin(user),
      cleanupAfterTenantDelete: false,
    }),
  ],
});
