"use client";

import Link from "next/link";
import { useState } from "react";
import { canRentTitle, catalogAccessLabel, rentalStatusLabel } from "@/lib/access";
import { formatDuration, titleMeta } from "@/lib/catalog";
import { formatSek } from "@/lib/plans";
import type { Title } from "@/lib/types";
import { Suspense } from "react";
import { useRentals } from "./RentalProvider";
import { useSubscription } from "./SubscriptionProvider";
import { VideoPlayer } from "./VideoPlayer";

export function TitleDetail({ title }: { title: Title }) {
  const { plan } = useSubscription();
  const { getRental, now, ready } = useRentals();
  const rental = getRental(title.slug);
  const seasons = title.seasons ?? [];
  const [seasonNumber, setSeasonNumber] = useState(seasons[0]?.number ?? 1);
  const season = seasons.find((item) => item.number === seasonNumber) ?? seasons[0];
  const [episodeId, setEpisodeId] = useState(season?.episodes[0]?.id ?? "");

  const episode = season?.episodes.find((item) => item.id === episodeId) ?? season?.episodes[0];

  const clip = title.kind === "serie" && episode ? episode.clip : title.clip;
  const heading =
    title.kind === "serie" && episode
      ? `${title.title} · S${episode.season}A${episode.number} ${episode.title}`
      : title.title;
  const subheading =
    title.kind === "serie" && episode
      ? `${formatDuration(episode.durationMin)} · ${episode.synopsis}`
      : title.tagline;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">
        {title.kind === "film" ? "Svensk film" : "Svensk serie"} · irlgamers.com/film
      </p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0] sm:text-5xl">{title.title}</h1>
      <p className="mt-3 text-sm text-white/60">{titleMeta(title)}</p>
      {ready ? (
        <p className={`mt-2 text-sm ${rental ? "text-[#e8b86d]" : "text-white/60"}`}>
          {rental ? rentalStatusLabel(rental, now) : catalogAccessLabel(title, plan, rental, now)}
        </p>
      ) : null}
      {canRentTitle(title) && title.rentalPriceSek && !rental && !plan ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/film/hyra?film=${title.slug}`}
            className="rounded-full bg-[#e8b86d] px-4 py-2 text-sm font-semibold text-[#1a1208]"
          >
            Hyr i 48 timmar · {formatSek(title.rentalPriceSek)}
          </Link>
          <Link
            href="/film/planer"
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white"
          >
            Skaffa prenumeration
          </Link>
        </div>
      ) : null}
      <p className="mt-4 max-w-3xl text-base leading-7 text-white/75">{title.synopsis}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {title.genres.map((genre) => (
          <span key={genre} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">
            {genre}
          </span>
        ))}
      </div>

      {title.kind === "serie" && season ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex flex-wrap gap-2">
            {seasons.map((item) => (
              <button
                key={item.number}
                type="button"
                onClick={() => {
                  setSeasonNumber(item.number);
                  setEpisodeId(item.episodes[0]?.id ?? "");
                }}
                className={`rounded-full px-4 py-1.5 text-sm ${
                  item.number === season.number ? "bg-[#e8b86d] text-[#1a1208]" : "bg-white/10 text-white"
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            {season.episodes.map((item) => {
              const active = item.id === episode?.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEpisodeId(item.id)}
                  className={`rounded-2xl border px-4 py-3 text-left ${
                    active ? "border-[#e8b86d] bg-[#e8b86d]/10" : "border-white/10 bg-black/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-white">
                      Avsnitt {item.number}: {item.title}
                    </p>
                    <span className="text-xs text-white/50">{formatDuration(item.durationMin)}</span>
                  </div>
                  <p className="mt-1 text-sm text-white/65">{item.synopsis}</p>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="mt-8">
        <Suspense fallback={<p className="text-white/70">Laddar spelaren…</p>}>
          <VideoPlayer
            key={`${clip}-${heading}-${plan?.id ?? "ingen"}-${rental?.expiresAt ?? "ingen-hyra"}`}
            title={title}
            clip={clip}
            heading={heading}
            subheading={subheading}
          />
        </Suspense>
      </div>
    </div>
  );
}
