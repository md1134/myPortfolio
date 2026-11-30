import { ContactLinks } from "@/components/ContactLinks";
import { PageIntro } from "@/components/PageIntro";
import { ToAdd } from "@/components/ToAdd";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Contact Blessing M. Yabe about jobs, internships, freelance projects or academic opportunities.",
  "/contact",
);

export default function Contact() {
  const missing = [
    !site.email && "Professional email",
    !site.linkedin && "LinkedIn URL",
    !site.cv && "CV PDF",
  ].filter((item): item is string => Boolean(item));

  return (
    <>
      <PageIntro title="Contact">
        <p>I am open to jobs, internships, freelance projects and academic opportunities.</p>
      </PageIntro>
      <ToAdd items={missing} />
      <div className="border-line border-t py-10">
        <ContactLinks />
      </div>
    </>
  );
}
