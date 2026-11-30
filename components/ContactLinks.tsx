import { Download, Mail } from "lucide-react";
import { site } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { ExternalLink } from "./ExternalLink";

export function ContactLinks() {
  return (
    <div className="space-y-5">
      {site.email && (
        <p className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${site.email}`} className="link break-all">
            <Mail aria-hidden className="mr-2 inline size-5" />
            {site.email}
          </a>
          <CopyButton value={site.email} />
        </p>
      )}
      <ul className="flex flex-wrap gap-3">
        {site.github && (
          <li>
            <ExternalLink href={site.github} className="button button-secondary">
              GitHub
            </ExternalLink>
          </li>
        )}
        {site.linkedin && (
          <li>
            <ExternalLink href={site.linkedin} className="button button-secondary">
              LinkedIn
            </ExternalLink>
          </li>
        )}
        {site.cv && (
          <li>
            <a href={site.cv} download className="button button-secondary">
              <Download aria-hidden className="size-5" />
              Download CV
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
