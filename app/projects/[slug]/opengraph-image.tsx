import { getProject, projects } from "@/content/projects";
import { site } from "@/content/site";
import { ogSize, shareImage } from "@/lib/og";

export const alt = `Project case study by ${site.name}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return shareImage(project?.name ?? site.name, `A project case study by ${site.name}`);
}
