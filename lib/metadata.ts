import type { Metadata } from "next";
import { site } from "@/content/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  /** Leave unset for pages that have their own opengraph-image file. */
  image: string | null = "/opengraph-image",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      ...(image && { images: [image] }),
    },
  };
}
