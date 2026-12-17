import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page on this site is prerendered at build time (no ISR, no revalidate),
// so prerendered pages are served straight from the Workers static assets.
// No R2 bucket or KV namespace is needed. If a page ever starts using
// `revalidate`, switch to the R2 incremental cache:
// https://opennext.js.org/cloudflare/caching
const config = defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});

// `npm run build` runs `opennextjs-cloudflare build` (that is what Workers Builds
// calls before `npx wrangler deploy`), so OpenNext must call `next build` through
// its own script, or it would invoke `npm run build` again and loop forever.
config.buildCommand = "npm run build:next";

export default config;
