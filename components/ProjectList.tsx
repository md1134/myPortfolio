import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectList({
  projects,
  headingLevel: Heading = "h3",
}: {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul>
      {projects.map((project) => (
        <li key={project.slug} className="border-line border-t py-8 first:border-t-0 first:pt-0">
          <article className="grid gap-5 lg:grid-cols-[1fr_17rem] lg:gap-10">
            <div className="space-y-2">
              <Heading className="font-display text-2xl leading-snug">
                <Link href={`/projects/${project.slug}`} className="hover:text-accent underline">
                  {project.name}
                </Link>
              </Heading>
              <p className="text-ink text-base">{project.kind}</p>
              <p className="text-soft max-w-[60ch]">{project.summary}</p>
              {project.technology.length > 0 && (
                <ul aria-label="Technologies" className="flex flex-wrap gap-2 pt-1 text-sm">
                  {project.technology.map(({ name }) => (
                    <li key={name} className="bg-raised rounded px-2 py-1">
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <dl className="border-accent space-y-3 self-start border-l-2 pl-4 text-base">
              <div>
                <dt className="text-soft">My role</dt>
                <dd>{project.role}</dd>
              </div>
              {project.result && (
                <div>
                  <dt className="text-soft">{project.kind === "Concept" ? "Status" : "Result"}</dt>
                  <dd className="font-semibold">{project.result}</dd>
                </div>
              )}
            </dl>
          </article>
        </li>
      ))}
    </ul>
  );
}
