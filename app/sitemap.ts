import type { MetadataRoute } from "next";

import { SERVICES } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

const PAGES = [
  "",
  "/about",
  "/services",
  "/portfolio",
  "/certifications",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...SERVICES.map((s) => `/services/${s.slug}`)].map(
    (path) => ({ url: `${SITE_URL}${path}` }),
  );
}
