import type { MetadataRoute } from "next";
import { projects, siteUrl } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/services", "/projects", "/contact", ...projects.map(p => `/projects/${p.slug}`)].map(path => ({ url: `${siteUrl}${path}` }));
}
