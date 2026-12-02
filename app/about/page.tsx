import { PageIntro } from "@/components/PageIntro";
import { about, approach, education } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About",
  "Education, professional interests, engineering approach and career direction of Blessing M. Yabe.",
  "/about",
);

export default function About() {
  return (
    <>
      <PageIntro title="About me" />
      <section className="split">
        <h2>Background and direction</h2>
        <div className="prose-block">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
      <section className="split">
        <h2>Education</h2>
        <div>
          <p className="font-semibold">{education.institution}</p>
          <p>{education.degree}</p>
          <p className="text-soft">{education.status}</p>
        </div>
      </section>
      <section className="split">
        <h2>How I work</h2>
        <ul className="space-y-5">
          {approach.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p className="text-soft max-w-[60ch]">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
