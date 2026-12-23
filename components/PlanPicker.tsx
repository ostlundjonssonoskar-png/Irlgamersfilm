"use client";

import Link from "next/link";
import { useState } from "react";
import { PLANS, formatSek, yearlySavings } from "@/lib/plans";
import type { BillingPeriod } from "@/lib/types";
export function PlanPicker() {
  const [period, setPeriod] = useState<BillingPeriod>("month");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0] sm:text-5xl">Välj din plan</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
        Tre tydliga nivåer. Byt när du vill. Årsvis betalning ger lägre pris per månad och en tydlig
        besparing jämfört med att betala månad för månad.
      </p>

      <div className="mt-8 inline-flex rounded-full border border-white/15 bg-white/5 p-1">
        <button
          type="button"
          onClick={() => setPeriod("month")}
          className={`rounded-full px-4 py-2 text-sm ${
            period === "month" ? "bg-[#e8b86d] text-[#1a1208]" : "text-white/70"
          }`}
        >
          Månadsvis
        </button>
        <button
          type="button"
          onClick={() => setPeriod("year")}
          className={`rounded-full px-4 py-2 text-sm ${
            period === "year" ? "bg-[#e8b86d] text-[#1a1208]" : "text-white/70"
          }`}
        >
          Årsvis
        </button>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {PLANS.map((item) => {
          const price = period === "year" ? item.yearlyPrice : item.monthlyPrice;
          const savings = yearlySavings(item);
          return (
            <article
              key={item.id}
              className={`rounded-3xl border p-6 ${
                item.id === "1080p" ? "border-[#e8b86d] bg-[#e8b86d]/8" : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#e8b86d]">
                {item.ads ? "Med reklam" : "Reklamfritt"}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-white">{item.name}</h2>
              <p className="mt-4 text-3xl font-semibold text-[#f7efe0]">
                {formatSek(price)}
                <span className="text-base font-normal text-white/60">/{period === "year" ? "år" : "mån"}</span>
              </p>
              {period === "year" ? (
                <p className="mt-2 text-sm text-[#e8b86d]">Spara {formatSek(savings)} per år</p>
              ) : (
                <p className="mt-2 text-sm text-white/50">
                  Eller {formatSek(item.yearlyPrice)}/år · spara {formatSek(savings)}
                </p>
              )}
              <p className="mt-4 text-sm leading-6 text-white/70">{item.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {item.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <Link
                href={`/film/kassa?plan=${item.id}&period=${period}`}
                className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#e8b86d] px-4 py-2.5 text-sm font-semibold text-[#1a1208]"
              >
                Välj den här planen
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
