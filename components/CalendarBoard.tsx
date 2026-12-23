"use client";

import { useState } from "react";
import { CoverArt } from "@/components/CoverArt";
import { formatDate, formatWeekday } from "@/lib/format";
import { getUpcomingReleases } from "@/src/data/releases";
import { PLATFORMS, type Platform } from "@/src/data/types";

export function CalendarBoard() {
  const [platform, setPlatform] = useState<Platform | "Alla">("Alla");
  const releases = getUpcomingReleases(platform);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#ff4d3a]">Spelkalender</p>
      <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Kommande spelsläpp</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
        Här samlar vi vårens och vinterns viktigaste släpp. Filtrera på plattform och se datum, genre
        och en kort beskrivning.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {(["Alla", ...PLATFORMS] as Array<Platform | "Alla">).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={platform === item}
            onClick={() => setPlatform(item)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              platform === item ? "bg-[#ff4d3a] text-white" : "bg-white/8 text-white/80 hover:bg-white/12"
            }`}
          >
            {item === "Alla" ? "Alla plattformar" : item}
          </button>
        ))}
      </div>

      {releases.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-8 text-white/70">
          Inga släpp matchade den valda plattformen.
        </p>
      ) : (
        <ol className="mt-8 space-y-4">
          {releases.map((release) => (
            <li key={release.slug} className="overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]">
              <article className="grid md:grid-cols-[220px_1fr]">
                <CoverArt cover={release.cover} title={release.title} className="min-h-40" />
                <div className="p-5">
                  <p className="text-xs uppercase tracking-[0.16em] text-[#ff4d3a]">
                    {formatWeekday(release.releaseDate)}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-white">{release.title}</h2>
                  <p className="mt-2 text-sm text-white/55">
                    {formatDate(release.releaseDate)} · {release.genre} · {release.publisher}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {release.platforms.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-white/70"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">{release.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
