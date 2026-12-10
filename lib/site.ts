export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mvcustombuilders.com"
).replace(/\/$/, "");

/**
 * Only the production deploy may be indexed. Preview/stage deploys (Vercel
 * preview, a `stage` branch, etc.) are noindexed and disallowed in robots.txt.
 * On a non-Vercel host, set NEXT_PUBLIC_NOINDEX=true on the stage environment.
 */
export const IS_INDEXABLE =
  process.env.NEXT_PUBLIC_NOINDEX !== "true" &&
  (process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV === "production"
    : process.env.NODE_ENV === "production");
