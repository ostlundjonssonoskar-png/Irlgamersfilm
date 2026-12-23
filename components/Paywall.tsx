"use client";

import Link from "next/link";
import { canRentTitle } from "@/lib/access";
import { formatSek } from "@/lib/plans";
import type { Title } from "@/lib/types";

export function Paywall({ title }: { title: Title }) {
  const rentable = canRentTitle(title);
  const price = title.rentalPriceSek ?? 39;

  return (
    <div className="overflow-hidden rounded-3xl border border-[#e8b86d]/30 bg-[#14110c]">
      <div className="border-b border-[#e8b86d]/15 px-6 py-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">Betalvägg · irlgamers.com/film</p>
        <h2 className="mt-2 font-serif text-3xl text-[#f7efe0]">
          {title.kind === "film" ? "Filmen är låst" : "Avsnittet är låst"}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
          {title.kind === "film"
            ? "Du behöver en aktiv prenumeration eller en hyrperiod för att spela upp den här filmen. Välj det som passar dig."
            : "Serieavsnitt ingår i prenumerationen. Hyrfilm gäller enskilda filmer i 48 timmar."}
        </p>
      </div>

      <div className={`grid gap-4 p-6 sm:p-8 ${rentable ? "lg:grid-cols-2" : ""}`}>
        <article className="rounded-3xl border border-white/10 bg-black/25 p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#e8b86d]">Hela katalogen</p>
          <h3 className="mt-2 font-serif text-2xl text-white">Skaffa prenumeration</h3>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Lås upp alla filmer och serier. Välj 720p med reklam för 29 kr/mån eller 100 kr/år, 1080p
            för 79 kr/mån eller 300 kr/år, eller 4K för 130 kr/mån eller 500 kr/år.
          </p>
          <Link
            href="/film/planer"
            className="mt-5 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
          >
            Skaffa prenumeration
          </Link>
        </article>

        {rentable ? (
          <article className="rounded-3xl border border-[#e8b86d]/25 bg-[#e8b86d]/8 p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#e8b86d]">Bara den här filmen</p>
            <h3 className="mt-2 font-serif text-2xl text-white">Hyr filmen i 48 timmar</h3>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Titta reklamfritt i upp till 4K i två dygn. När 48 timmar har gått låses filmen igen
              automatiskt. Övriga titlar förblir låsta utan plan.
            </p>
            <p className="mt-4 text-2xl font-semibold text-[#f7efe0]">{formatSek(price)}</p>
            <Link
              href={`/film/hyra?film=${title.slug}`}
              className="mt-5 inline-flex rounded-full border border-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#e8b86d] hover:bg-[#e8b86d]/10"
            >
              Hyr för {formatSek(price)}
            </Link>
          </article>
        ) : null}
      </div>
    </div>
  );
}
