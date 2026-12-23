"use client";

import Link from "next/link";
import { formatRemaining, remainingMs, rentalStatusLabel } from "@/lib/access";
import { getTitle } from "@/lib/catalog";
import { formatSek } from "@/lib/plans";
import { useRentals } from "./RentalProvider";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

export function RentalsView() {
  useBrowserOnly();
  const { ready, active, now, expire, clearAll } = useRentals();
  const { plan, cancel } = useSubscription();

  if (!ready) {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-white/70">Laddar hyrfilmerna…</p>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Mina hyrfilmer</h1>
      <p className="mt-4 text-white/70">
        Här ser du filmer som är hyrda i 48 timmar och hur mycket tid som återstår. När tiden tar slut
        låses filmen igen.
      </p>

      {active.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-white/75">Du har inga aktiva hyrfilmer just nu.</p>
          <Link
            href="/film"
            className="mt-5 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
          >
            Till katalogen
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {active.map((rental) => {
            const title = getTitle(rental.slug);
            return (
              <article key={rental.slug} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-[#e8b86d]">{rentalStatusLabel(rental, now)}</p>
                <h2 className="mt-1 font-serif text-2xl text-white">{rental.title}</h2>
                <p className="mt-2 text-sm text-white/60">
                  {formatSek(rental.priceSek)} · {formatRemaining(remainingMs(rental, now))} kvar · går ut{" "}
                  {new Date(rental.expiresAt).toLocaleString("sv-SE")}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href={`/film/${rental.slug}`}
                    className="rounded-full bg-[#e8b86d] px-4 py-2 text-sm font-semibold text-[#1a1208]"
                  >
                    Fortsätt titta
                  </Link>
                  {title ? (
                    <button
                      type="button"
                      onClick={() => expire(rental.slug)}
                      className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80"
                    >
                      Testa utgången hyra
                    </button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="mt-10 rounded-3xl border border-white/10 bg-black/25 p-5">
        <h2 className="font-serif text-2xl text-white">Testa betalväggen</h2>
        <p className="mt-2 text-sm leading-6 text-white/65">
          Återställ kontot till Ingen plan eller rensa hyrorna för att se låsvyn igen. Nuvarande plan:{" "}
          {plan ? plan.name : "Ingen plan"}.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={cancel}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80"
          >
            Återställ till Ingen plan
          </button>
          <button
            type="button"
            onClick={clearAll}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80"
          >
            Rensa alla hyror
          </button>
        </div>
      </div>
    </div>
  );
}
