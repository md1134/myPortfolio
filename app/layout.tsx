import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import "@/styles/globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { ExternalLink } from "@/components/ExternalLink";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/metadata";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.roles[0]}`, template: `%s | ${site.name}` },
  description: site.statement,
  openGraph: { siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1b2027" };

const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Applies a saved theme before the first paint, so the page does not flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="button button-primary sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="wrap flex-1">
          {children}
        </main>
        <footer className="border-line mt-12 border-t">
          <div className="wrap text-soft flex flex-wrap justify-between gap-3 py-8 text-base">
            <p>{site.name}</p>
            <ul className="flex gap-5">
              {site.github && (
                <li>
                  <ExternalLink href={site.github}>GitHub</ExternalLink>
                </li>
              )}
              {site.linkedin && (
                <li>
                  <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
                </li>
              )}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
