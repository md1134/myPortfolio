import Link from "next/link";
import { experience } from "@/content/profile";

export function ExperienceList({ headingLevel: Heading = "h2" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <>
      {experience.map((group) => (
        <section key={group.title} className="split">
          <Heading className="font-display text-xl">{group.title}</Heading>
          <ul className="space-y-6">
            {group.entries.map((entry) => (
              <li key={entry.title}>
                <p className="font-semibold">
                  {entry.project ? (
                    <Link href={`/projects/${entry.project}`} className="link">
                      {entry.title}
                    </Link>
                  ) : (
                    entry.title
                  )}
                </p>
                <p className="text-soft max-w-[60ch]">{entry.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
