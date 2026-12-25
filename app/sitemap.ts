import type { MetadataRoute } from "next";
import { pages } from "./data/rewrite";
import { siteConfig } from "./seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.entries(pages).filter(([, page]) => !page.noIndex).map(([path]) => path), "/terms"].map(path => ({ url: `${siteConfig.url}${path === "/" ? "" : path}`, lastModified: "2026-12-20" }));
}
