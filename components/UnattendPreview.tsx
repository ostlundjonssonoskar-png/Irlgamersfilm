"use client";

import { useState } from "react";

export function UnattendPreview({ xml }: { xml: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyXml() {
    try {
      await navigator.clipboard.writeText(xml);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const copyLabel =
    status === "copied" ? "Kopierad" : status === "error" ? "Kunde inte kopiera" : "Kopiera";

  return (
    <details className="group rounded-3xl border border-white/10 bg-[#10131a] open:bg-[#10131a]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left marker:content-none sm:px-6">
        <span>
          <span className="block font-display text-2xl text-white">Förhandsvisa XML-koden</span>
          <span className="mt-1 block text-sm text-white/60">
            Fäll ut filen och granska innehållet innan du laddar ner.
          </span>
        </span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/70 group-open:hidden">
          Visa
        </span>
        <span className="hidden rounded-full border border-white/15 px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/70 group-open:inline">
          Dölj
        </span>
      </summary>
      <div className="border-t border-white/10 px-5 py-4 sm:px-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">autounattend.xml</p>
          <button
            type="button"
            onClick={copyXml}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white hover:border-[#ff4d3a]/60 hover:bg-white/10"
          >
            {copyLabel}
          </button>
        </div>
        <pre className="max-h-[28rem] overflow-auto rounded-2xl border border-white/10 bg-[#08090d] p-4 text-xs leading-6 text-white/80 sm:text-sm">
          <code>{xml}</code>
        </pre>
      </div>
    </details>
  );
}
