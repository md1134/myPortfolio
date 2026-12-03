"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

const pages = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="border-line border-b">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-3">
        <Link href="/" className="font-display py-2 text-xl font-semibold">
          {site.name}
        </Link>
        {/* On phones the button sits beside the name, above the links. */}
        <div className="sm:order-last">
          <ThemeToggle />
        </div>
        <nav aria-label="Main" className="w-full sm:ml-auto sm:w-auto">
          <ul className="flex flex-wrap gap-x-3.5 text-[0.95rem] sm:gap-x-5 sm:text-base">
            {pages.map(({ href, label }) => {
              const current = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className="text-soft hover:text-ink aria-[current=page]:text-ink aria-[current=page]:decoration-accent inline-block py-2 aria-[current=page]:underline aria-[current=page]:decoration-2"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
