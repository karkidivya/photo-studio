import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

// Neon's HTTP driver: works in Next.js server code and on Cloudflare Workers.
// DATABASE_URL comes from .env.local locally and a Wrangler secret in production.
export function db() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return drizzle(neon(url), { schema });
}

export { schema };
