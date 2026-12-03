import { PageIntro } from "@/components/PageIntro";
import { ProjectList } from "@/components/ProjectList";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Projects",
  "Case studies in backend engineering, full-stack development, integrations and public-sector data.",
  "/projects",
);

export default function Projects() {
  return (
    <>
      <PageIntro title="Projects">
        <p>What each project is, the part I played and what came of it.</p>
      </PageIntro>
      <div className="border-line border-t pt-10">
        <ProjectList projects={projects} headingLevel="h2" />
      </div>
    </>
  );
}
