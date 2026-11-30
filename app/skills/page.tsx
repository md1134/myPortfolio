import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { skillGroups } from "@/content/profile";
import { getProject } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Skills",
  "Technical skills grouped by area, each linked to a related project.",
  "/skills",
);

export default function Skills() {
  return (
    <>
      <PageIntro title="Skills">
        <p>Each skill links to a related project.</p>
      </PageIntro>
      {skillGroups.map((group) => (
        <section key={group.title} className="split">
          <h2 className="text-xl sm:text-2xl">{group.title}</h2>
          <ul className="space-y-5">
            {group.skills.map((skill) => (
              <li key={skill.name}>
                <h3 className="text-lg">{skill.name}</h3>
                <ul
                  aria-label={`Projects related to ${skill.name}`}
                  className="flex flex-wrap gap-x-5"
                >
                  {skill.evidence.map((slug) => (
                    <li key={slug} className="text-base">
                      <Link href={`/projects/${slug}`} className="link">
                        {getProject(slug)?.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
