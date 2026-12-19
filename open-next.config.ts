import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Static site, so the default in-memory cache is enough.
export default defineCloudflareConfig({});
