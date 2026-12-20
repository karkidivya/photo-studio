import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  // Lets phones on the same Wi-Fi open the dev server (npm run dev).
  allowedDevOrigins: ["192.168.1.68", "192.168.*.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Photos are resized by the Unsplash/Pexels CDNs directly (see the loader).
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
  },
};

// Local secrets live in .dev.vars (also used by `wrangler dev`). They are loaded only for
// `next dev`: OpenNext embeds every .env* file into the deployed Worker, so we don't use those.
export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER && existsSync(".dev.vars")) process.loadEnvFile(".dev.vars");
  return nextConfig;
}
