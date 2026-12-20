import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  // Only ever look at the studio schema; the database also holds another app's tables.
  schemaFilter: ["studio"],
  dbCredentials: { url: process.env.DATABASE_URL! },
});
