"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const isLight = () => document.documentElement.dataset.theme === "light";

/** Dark is the default. The visitor's choice is remembered in their browser. */
export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const Icon = light ? Moon : Sun;

  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="border-line hover:border-accent inline-flex size-11 cursor-pointer items-center justify-center rounded-md border"
    >
      <Icon aria-hidden className="size-5" />
    </button>
  );
}
