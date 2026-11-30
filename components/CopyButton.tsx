"use client";

import { useState } from "react";

export function CopyButton({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button type="button" onClick={copy} className="button button-secondary cursor-pointer">
      <span aria-live="polite">
        {status === "copied"
          ? "Email copied"
          : status === "failed"
            ? "Select the address to copy it"
            : "Copy email"}
      </span>
    </button>
  );
}
