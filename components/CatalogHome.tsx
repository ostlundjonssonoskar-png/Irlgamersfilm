"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { rentalStatusLabel } from "@/lib/access";
import { GENRES, TITLES, clipSources, searchTitles, titleMeta } from "@/lib/catalog";
import type { Genre, TitleKind } from "@/lib/types";
import { useRentals } from "./RentalProvider";
import { TitleCard } from "./TitleCard";

const KIND_FILTERS: Array<{ id: "alla" | TitleKind; label: string }> = [
  { id: "alla", label: "Allt" },
  { id: "film", label: "Filmer" },
  { id: "serie", label: "Serier" },
];

export function CatalogHome() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"alla" | TitleKind>("alla");
  const [genre, setGenre] = useState<Genre | "Alla">("Alla");
  const { active, now, ready } = useRentals();

  const featured = TITLES.find((title) => title.featured && title.kind === "film") ?? TITLES[0];
  const results = searchTitles(query, kind, genre);
  const films = results.filter((title) => title.kind === "film");
  const series = results.filter((title) => title.kind === "serie");

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src={clipSources(featured.clip).poster}
            alt=""
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080b] via-[#07080b]/80 to-[#07080b]/30" />
        </div>
        <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#e8b86d]">irlgamers.com/film</p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-[#f7efe0] sm:text-6xl">
              Svenska filmer och serier, när du vill.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              IRLGamers Film samlar svenska berättelser i en biokänsla för soffan. Skaffa en plan för
              hela katalogen, eller hyr en film i 48 timmar. Utan plan eller aktiv hyra är
              uppspelningen låst.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/film/${featured.slug}`}
                className="rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208] hover:bg-[#f0c98a]"
              >
                Se {featured.title}
              </Link>
              <Link
                href="/film/planer"
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white hover:bg-white/10"
              >
                Jämför planer
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-black/30 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-white/50">Utvalt just nu</p>
            <h2 className="mt-2 font-serif text-3xl text-white">{featured.title}</h2>
            <p className="mt-2 text-sm text-white/70">{titleMeta(featured)}</p>
            <p className="mt-4 text-sm leading-6 text-white/75">{featured.synopsis}</p>
          </div>
        </div>
      </section>

      {ready && active.length > 0 ? (
        <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
          <div className="rounded-3xl border border-[#e8b86d]/25 bg-[#e8b86d]/8 p-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl text-[#f7efe0]">Mina hyrfilmer</h2>
                <p className="mt-1 text-sm text-white/65">Aktiva 48-timmarshyror och återstående tid.</p>
              </div>
              <Link href="/film/hyrfilmer" className="text-sm text-[#e8b86d]">
                Visa alla hyror
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {active.map((rental) => (
                <Link
                  key={rental.slug}
                  href={`/film/${rental.slug}`}
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3"
                >
                  <p className="font-medium text-white">{rental.title}</p>
                  <p className="mt-1 text-sm text-[#e8b86d]">{rentalStatusLabel(rental, now)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-serif text-3xl text-[#f7efe0]">Katalogen</h2>
            <p className="mt-1 text-sm text-white/60">
              Filmer kan hyras i 48 timmar. Serier ingår i prenumerationen. Öppna en titel för att se
              låsstatus eller spela upp.
            </p>
          </div>
          <label className="block w-full max-w-md">
            <span className="sr-only">Sök i katalogen</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Sök efter titel, genre eller handling"
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#e8b86d]"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {KIND_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setKind(item.id)}
              className={`rounded-full px-4 py-1.5 text-sm ${
                kind === item.id ? "bg-[#e8b86d] text-[#1a1208]" : "bg-white/8 text-white/80 hover:bg-white/12"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setGenre("Alla")}
            className={`rounded-full px-3 py-1 text-xs ${
              genre === "Alla" ? "bg-white text-[#07080b]" : "border border-white/15 text-white/70"
            }`}
          >
            Alla genrer
          </button>
          {GENRES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setGenre(item)}
              className={`rounded-full px-3 py-1 text-xs ${
                genre === item ? "bg-white text-[#07080b]" : "border border-white/15 text-white/70"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-8 text-white/70">
            Inga titlar matchade sökningen. Prova ett annat ord eller rensa filtren.
          </p>
        ) : (
          <div className="mt-10 space-y-12">
            {films.length > 0 && kind !== "serie" ? (
              <CatalogRow heading="Svenska filmer" titles={films} />
            ) : null}
            {series.length > 0 && kind !== "film" ? (
              <CatalogRow heading="Svenska serier" titles={series} />
            ) : null}
          </div>
        )}
      </section>
    </div>
  );
}

function CatalogRow({ heading, titles }: { heading: string; titles: typeof TITLES }) {
  return (
    <div>
      <h3 className="mb-4 font-serif text-2xl text-white">{heading}</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {titles.map((title) => (
          <TitleCard key={title.slug} title={title} />
        ))}
      </div>
    </div>
  );
}
