"use client";

import { useState } from "react";

export function ShareButton({ title, path }: { title: string; path: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  async function share() {
    const url = `${window.location.origin}${path}`;

    try {
      if (navigator.share) {
        await navigator.share({ title, url, text: title });
        setStatus("shared");
        return;
      }
    } catch {
      // Fall through to clipboard if the share sheet is cancelled or unavailable.
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("idle");
    }
  }

  const label =
    status === "copied" ? "Länk kopierad" : status === "shared" ? "Delad" : "Dela artikeln";

  return (
    <button
      type="button"
      onClick={share}
      className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white hover:border-[#ff4d3a]/60 hover:bg-white/10"
    >
      {label}
    </button>
  );
}
