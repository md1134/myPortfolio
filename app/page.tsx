import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { ContactLinks } from "@/components/ContactLinks";
import { ExperienceList } from "@/components/ExperienceList";
import { ProjectList } from "@/components/ProjectList";
import { about, education, skillGroups } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    jobTitle: site.roles,
    affiliation: { "@type": "CollegeOrUniversity", name: education.institution },
    sameAs: [site.github, site.linkedin].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <section className="flex flex-col-reverse items-start gap-8 py-14 sm:py-24 md:flex-row md:justify-between">
        <div>
          <h1 className="text-5xl sm:text-7xl">{site.name}</h1>
          <ul className="font-display text-accent mt-5 flex flex-col text-xl sm:flex-row sm:text-2xl">
            {site.roles.map((role) => (
              <li
                key={role}
                className="sm:border-line sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0"
              >
                {role}
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[46ch] text-2xl leading-snug">{site.statement}</p>
          <p className="text-soft mt-4 max-w-[60ch]">{site.introduction}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="button button-primary">
              View projects
            </Link>
            {site.cv ? (
              <a href={site.cv} download className="button button-secondary">
                <Download aria-hidden className="size-5" />
                Download CV
              </a>
            ) : (
              <Link href="/contact" className="button button-secondary">
                Contact me
              </Link>
            )}
          </div>
        </div>
        {site.photo && (
          <Image
            src={site.photo}
            alt={`Portrait of ${site.name}`}
            width={288}
            height={288}
            preload
            className="size-40 rounded-md object-cover md:size-72"
          />
        )}
      </section>

      <section aria-labelledby="selected" className="border-line border-t py-12">
        <h2 id="selected" className="mb-10">
          Selected projects
        </h2>
        <ProjectList projects={featuredProjects} />
        <p className="mt-4">
          <Link href="/projects" className="link">
            See all projects
          </Link>
        </p>
      </section>

      <section aria-labelledby="about" className="split">
        <h2 id="about">About me</h2>
        <div>
          <div className="prose-block">
            <p>{about[0]}</p>
          </div>
          <p className="mt-6 font-semibold">Technical focus</p>
          <ul className="text-soft mt-1">
            {skillGroups.map((group) => (
              <li key={group.title}>{group.title}</li>
            ))}
          </ul>
          <p className="mt-5 flex gap-6">
            <Link href="/about" className="link">
              More about me
            </Link>
            <Link href="/skills" className="link">
              See my skills
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="highlights" className="border-line border-t pt-12">
        <h2 id="highlights" className="mb-8">
          Awards and leadership
        </h2>
        <ExperienceList headingLevel="h3" />
      </section>

      <section aria-labelledby="contact" className="split">
        <h2 id="contact">Get in touch</h2>
        <div className="space-y-6">
          <p className="text-soft max-w-[60ch]">
            I am open to jobs, internships, freelance projects and academic opportunities.
          </p>
          <ContactLinks />
        </div>
      </section>
    </>
  );
}
