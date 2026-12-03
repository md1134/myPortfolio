import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/ExternalLink";
import { PageIntro } from "@/components/PageIntro";
import { ToAdd } from "@/components/ToAdd";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(project.name, project.summary, `/projects/${project.slug}`, null);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="split">
      <h2 className="text-xl sm:text-2xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Text({ title, paragraphs }: { title: string; paragraphs?: string[] }) {
  if (!paragraphs?.length) return null;
  return (
    <Section title={title}>
      <div className="prose-block">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const previous = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article>
      <PageIntro title={project.name}>
        <p>{project.kind}</p>
      </PageIntro>
      <ToAdd items={project.toAdd} />

      <Text title="Overview" paragraphs={project.overview} />
      <Text title="Problem" paragraphs={project.problem} />
      <Text title="Solution" paragraphs={project.solution} />
      <Text title="My role" paragraphs={project.contribution} />

      {project.architecture && (
        <Section title="Architecture">
          <ol className="max-w-md">
            {project.architecture.steps.map((step) => (
              <li key={step.name} className="group">
                <div className="bg-raised border-line rounded-md border px-5 py-3">
                  <p className="font-semibold">{step.name}</p>
                  <p className="text-soft text-base">{step.detail}</p>
                </div>
                <div aria-hidden className="bg-accent mx-auto h-6 w-0.5 group-last:hidden" />
              </li>
            ))}
          </ol>
          {project.architecture.note && (
            <p className="text-soft mt-3 text-base">{project.architecture.note}</p>
          )}
        </Section>
      )}

      {project.technology.length > 0 && (
        <Section title="Technology">
          <ul className="space-y-2">
            {project.technology.map(({ name, why }) => (
              <li key={name}>
                <span className="font-semibold">{name}</span>
                {why && <p className="text-soft max-w-[60ch]">{why}</p>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Text title="Engineering decisions" paragraphs={project.decisions} />
      <Text title="Outcome" paragraphs={project.outcome} />

      {project.screenshots.length > 0 && (
        <Section title="Screenshots">
          <div className="space-y-6">
            {project.screenshots.map(({ caption, ...shot }) => (
              <figure key={shot.src}>
                <Image {...shot} alt={shot.alt} className="border-line h-auto rounded-md border" />
                <figcaption className="text-soft mt-2 max-w-[60ch] text-base">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {project.links.length > 0 && (
        <Section title="Links">
          <ul className="space-y-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href}>{link.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="border-line flex flex-wrap gap-3 border-t pt-10">
        <Link href="/contact" className="button button-primary">
          Ask me about this project
        </Link>
        <Link href="/projects" className="button button-secondary">
          Back to all projects
        </Link>
      </div>

      <nav aria-label="More projects" className="mt-10 grid gap-6 sm:grid-cols-2">
        {previous && (
          <p>
            <span className="text-soft block text-base">Previous project</span>
            <Link href={`/projects/${previous.slug}`} className="link">
              {previous.name}
            </Link>
          </p>
        )}
        {next && (
          <p className="sm:col-start-2 sm:text-right">
            <span className="text-soft block text-base">Next project</span>
            <Link href={`/projects/${next.slug}`} className="link">
              {next.name}
            </Link>
          </p>
        )}
      </nav>
    </article>
  );
}
