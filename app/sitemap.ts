import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/projects", "/skills", "/experience", "/contact"];
  const studies = projects.map(({ slug }) => `/projects/${slug}`);
  return [...pages, ...studies].map((path) => ({ url: `${siteUrl}${path}` }));
}
