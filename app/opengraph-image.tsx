import { site } from "@/content/site";
import { ogSize, shareImage } from "@/lib/og";

export const alt = `${site.name}, ${site.roles.join(", ")}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage(site.name, site.roles.join(", "));
}
