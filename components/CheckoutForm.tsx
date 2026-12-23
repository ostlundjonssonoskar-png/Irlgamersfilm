"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { formatSek, getPlan, periodLabel, priceFor, yearlySavings } from "@/lib/plans";
import type { BillingPeriod, PlanId } from "@/lib/types";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

function isPlanId(value: string | null): value is PlanId {
  return value === "720p" || value === "1080p" || value === "4k";
}

function isPeriod(value: string | null): value is BillingPeriod {
  return value === "month" || value === "year";
}

export function CheckoutForm() {
  useBrowserOnly();
  const params = useSearchParams();
  const router = useRouter();
  const { activate, plan } = useSubscription();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const planId = params.get("plan");
  const periodParam = params.get("period");
  const selected = useMemo(() => {
    if (!isPlanId(planId) || !isPeriod(periodParam)) return null;
    return { plan: getPlan(planId), period: periodParam };
  }, [periodParam, planId]);

  if (!selected) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-white/75">
        <h1 className="font-serif text-3xl text-white">Ingen plan vald</h1>
        <p className="mt-3">Gå tillbaka till planerna och välj 720p, 1080p eller 4K.</p>
        <Link href="/film/planer" className="mt-6 inline-flex text-[#e8b86d]">
          Till planerna
        </Link>
      </div>
    );
  }

  const checkout = selected;
  const price = priceFor(checkout.plan, checkout.period);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Ange en giltig e-postadress för testkontot.");
      return;
    }
    activate(checkout.plan.id, checkout.period, email);
    router.push("/film/konto");
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">Testkassa · irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Bekräfta din plan</h1>
      <p className="mt-3 text-sm leading-6 text-white/70">
        Det här är ett testläge. Ingen kortbetalning genomförs. Planen sparas i webbläsaren så att du
        direkt kan prova reklam, upplösning och uppgradering i spelaren.
      </p>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm text-white/50">Vald plan</p>
        <p className="mt-1 font-serif text-2xl text-white">{selected.plan.name}</p>
        <p className="mt-2 text-lg text-[#f7efe0]">
          {formatSek(price)}/{periodLabel(selected.period)}
        </p>
        {selected.period === "year" ? (
          <p className="mt-1 text-sm text-[#e8b86d]">
            Du sparar {formatSek(yearlySavings(selected.plan))} jämfört med månadsvis betalning.
          </p>
        ) : null}
        {plan ? <p className="mt-3 text-sm text-white/60">Nuvarande plan: {plan.name}</p> : null}
      </div>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <label className="block text-sm text-white/80">
          E-post för testkontot
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-[#e8b86d]"
            placeholder="namn@example.se"
            required
          />
        </label>
        {error ? <p className="text-sm text-red-300">{error}</p> : null}
        <button
          type="submit"
          className="w-full rounded-full bg-[#e8b86d] px-4 py-3 text-sm font-semibold text-[#1a1208]"
        >
          Aktivera {selected.plan.name}
        </button>
      </form>
    </div>
  );
}
