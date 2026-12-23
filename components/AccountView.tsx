"use client";

import Link from "next/link";
import { rentalStatusLabel } from "@/lib/access";
import { formatSek, periodLabel, priceFor } from "@/lib/plans";
import { useRentals } from "./RentalProvider";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

export function AccountView() {
  useBrowserOnly();
  const { ready, subscription, plan, cancel } = useSubscription();
  const { ready: rentalsReady, active, now, expire, clearAll } = useRentals();

  if (!ready || !rentalsReady) {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-white/70">Laddar kontot…</p>;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Mitt konto</h1>

      {!subscription || !plan ? (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-white/50">Aktiv plan</p>
          <p className="mt-1 font-serif text-3xl text-white">Ingen plan</p>
          <p className="mt-3 text-white/70">
            Du har ingen aktiv prenumeration. Filmer kan hyras i 48 timmar, och serier kräver en plan.
          </p>
          <Link
            href="/film/planer"
            className="mt-6 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
          >
            Skaffa prenumeration
          </Link>
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-white/50">Aktiv plan</p>
          <p className="mt-1 font-serif text-3xl text-white">{plan.name}</p>
          <p className="mt-2 text-white/75">
            {formatSek(priceFor(plan, subscription.period))}/{periodLabel(subscription.period)}
          </p>
          <p className="mt-2 text-sm text-white/60">Testkonto: {subscription.email}</p>
          <p className="mt-2 text-sm text-white/60">
            Max upplösning: {plan.quality}. {plan.ads ? "Reklam visas vid uppspelning." : "Reklamfritt."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/film/planer"
              className="rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
            >
              Byt plan
            </Link>
            <button
              type="button"
              onClick={cancel}
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/80"
            >
              Avsluta testplanen
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-white/50">Hyrfilmer</p>
            <h2 className="mt-1 font-serif text-2xl text-white">Mina hyrfilmer</h2>
          </div>
          <Link href="/film/hyrfilmer" className="text-sm text-[#e8b86d]">
            Öppna översikten
          </Link>
        </div>
        {active.length === 0 ? (
          <p className="mt-4 text-sm text-white/65">Inga aktiva hyror just nu.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {active.map((rental) => (
              <li key={rental.slug} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                <p className="font-medium text-white">{rental.title}</p>
                <p className="mt-1 text-sm text-[#e8b86d]">{rentalStatusLabel(rental, now)}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Link href={`/film/${rental.slug}`} className="text-sm text-white">
                    Titta
                  </Link>
                  <button
                    type="button"
                    onClick={() => expire(rental.slug)}
                    className="text-sm text-white/70"
                  >
                    Testa utgången hyra
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/film" className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white">
          Till katalogen
        </Link>
        <button
          type="button"
          onClick={cancel}
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/80"
        >
          Återställ till Ingen plan
        </button>
        <button
          type="button"
          onClick={clearAll}
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/80"
        >
          Rensa alla hyror
        </button>
      </div>
    </div>
  );
}
