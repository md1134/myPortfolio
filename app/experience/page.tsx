import { ExperienceList } from "@/components/ExperienceList";
import { PageIntro } from "@/components/PageIntro";
import { ToAdd } from "@/components/ToAdd";
import { experienceToAdd } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Experience and achievements",
  "Awards, technical leadership, certificates and public service, including the UNDP AI for Good Challenge.",
  "/experience",
);

export default function Experience() {
  return (
    <>
      <PageIntro title="Experience and achievements" />
      <ToAdd items={experienceToAdd} />
      <ExperienceList />
    </>
  );
}
