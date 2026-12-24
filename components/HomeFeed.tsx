"use client";

import { useState } from "react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { CoverArt } from "@/components/CoverArt";
import { formatDate, formatReadingTime, formatShortDate } from "@/lib/format";
import {
  getFeaturedArticle,
  getHotArticles,
  getLatestArticles,
  searchArticles,
} from "@/src/data/articles";
import { getNextReleases } from "@/src/data/releases";
import { CATEGORIES, PLATFORMS, type Category, type Platform } from "@/src/data/types";

export function HomeFeed() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "Alla">("Alla");
  const [platform, setPlatform] = useState<Platform | "Alla">("Alla");

  const featured = getFeaturedArticle();
  const latest = getLatestArticles(5);
  const hot = getHotArticles(4);
  const upcoming = getNextReleases(4);
  const results = searchArticles(query, category, platform);

  return (
    <div>
      <section className="border-b border-white/10">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.4fr_0.8fr] lg:py-12">
          <Link
            href={`/nyheter/${featured.slug}`}
            className="group overflow-hidden rounded-3xl border border-white/10 bg-[#10131a]"
          >
            <CoverArt cover={featured.cover} title={featured.game ?? featured.category} className="aspect-[16/9]" />
            <div className="space-y-4 p-5 sm:p-7">
              <p className="text-xs uppercase tracking-[0.22em] text-[#ff4d3a]">Huvudnyhet</p>
              <h1 className="font-display text-4xl leading-none text-white sm:text-5xl">{featured.title}</h1>
              <p className="max-w-2xl text-base leading-7 text-white/75">{featured.dek}</p>
              <p className="text-sm text-white/50">
                {featured.author} · {formatDate(featured.publishedAt)} · {formatReadingTime(featured.readingMinutes)}
              </p>
            </div>
          </Link>

          <div className="grid gap-4">
            <aside className="rounded-3xl border border-white/10 bg-[#10131a] p-5">
              <h2 className="font-display text-2xl text-white">Senaste nytt</h2>
              <ul className="mt-4 space-y-4">
                {latest.map((article) => (
                  <li key={article.slug}>
                    <Link href={`/nyheter/${article.slug}`} className="block hover:text-[#ffd2cb]">
                      <p className="text-xs uppercase tracking-[0.14em] text-white/45">
                        {formatShortDate(article.publishedAt)} · {article.category}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-white">{article.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
            <aside className="rounded-3xl border border-white/10 bg-[#10131a] p-5">
              <h2 className="font-display text-2xl text-white">Hetast just nu</h2>
              <ol className="mt-4 space-y-3">
                {hot.map((article, index) => (
                  <li key={article.slug}>
                    <Link href={`/nyheter/${article.slug}`} className="flex gap-3 hover:text-[#ffd2cb]">
                      <span className="font-display text-2xl text-[#ff4d3a]">{index + 1}</span>
                      <span className="text-sm leading-6 text-white">{article.title}</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
          <Link
            href="/nedladdningar"
            className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-[#10131a] p-5 transition hover:border-[#ff4d3a]/50 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#ff4d3a]">Nedladdningar</p>
              <h2 className="mt-1 font-display text-2xl text-white">Windows-fil: autounattend.xml</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-white/65">
                Köp svarsfilen för 49 kr och lägg den i Windows-mappen innan installationen startar.
              </p>
            </div>
            <span className="inline-flex rounded-full bg-[#ff4d3a] px-4 py-2 text-sm font-semibold text-white">
              Till betalväggen
            </span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-3xl text-white">Alla artiklar</h2>
            <p className="mt-1 text-sm text-white/60">Sök och filtrera på kategori och plattform.</p>
          </div>
          <label className="block w-full max-w-md">
            <span className="sr-only">Sök bland spelnyheter</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sök efter spel, ämne eller författare"
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#ff4d3a]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {(["Alla", ...CATEGORIES] as Array<Category | "Alla">).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-1.5 text-sm ${
                category === item ? "bg-[#ff4d3a] text-white" : "bg-white/8 text-white/80 hover:bg-white/12"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {(["Alla", ...PLATFORMS] as Array<Platform | "Alla">).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={platform === item}
              onClick={() => setPlatform(item)}
              className={`rounded-full px-3 py-1 text-xs ${
                platform === item ? "bg-white text-[#08090d]" : "border border-white/15 text-white/70"
              }`}
            >
              {item === "Alla" ? "Alla plattformar" : item}
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-8 text-white/70">
            Inga artiklar matchade sökningen. Prova ett annat ord eller rensa filtren.
          </p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-white/10 bg-[#0b0d13]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl text-white">Kommande släpp</h2>
              <p className="mt-1 text-sm text-white/60">Ett urval från spelkalendern.</p>
            </div>
            <Link href="/kalender" className="text-sm text-[#ffb3aa] hover:text-white">
              Visa hela kalendern
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {upcoming.map((release) => (
              <article key={release.slug} className="overflow-hidden rounded-2xl border border-white/10 bg-[#10131a]">
                <div className="grid sm:grid-cols-[140px_1fr]">
                  <CoverArt cover={release.cover} title={release.title} className="min-h-28" />
                  <div className="p-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#ff4d3a]">
                      {formatDate(release.releaseDate)}
                    </p>
                    <h3 className="mt-1 font-display text-2xl text-white">{release.title}</h3>
                    <p className="mt-1 text-xs text-white/50">
                      {release.genre} · {release.platforms.join(", ")}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{release.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
