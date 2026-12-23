"use client";

import Link from "next/link";
import { formatSek, periodLabel, priceFor } from "@/lib/plans";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

export function AccountView() {
  useBrowserOnly();
  const { ready, subscription, plan, cancel } = useSubscription();

  if (!ready) {
    return <p className="mx-auto max-w-3xl px-4 py-16 text-white/70">Laddar kontot…</p>;
  }

  if (!subscription || !plan) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h1 className="font-serif text-4xl text-[#f7efe0]">Mitt konto</h1>
        <p className="mt-4 text-white/70">Du har ingen aktiv plan ännu.</p>
        <Link
          href="/film/planer"
          className="mt-6 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
        >
          Välj en plan
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Mitt konto</h1>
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
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/film/planer"
          className="rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
        >
          Byt plan
        </Link>
        <Link href="/film" className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white">
          Till katalogen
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
  );
}
