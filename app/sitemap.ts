import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";

/** /sitemap.xml for search engines (the human-readable sitemap is /sitemap). */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/shop", "/festivals", "/enquiry", "/faq", "/shipping", "/refunds", "/privacy", "/terms", "/sitemap"];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" || route === "/shop" || route === "/festivals" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.6,
  }));
}
