"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { canRentTitle, rentalStatusLabel } from "@/lib/access";
import { getTitle } from "@/lib/catalog";
import { formatSek } from "@/lib/plans";
import { RENTAL_HOURS } from "@/lib/rental-storage";
import type { Rental } from "@/lib/types";
import { useRentals } from "./RentalProvider";
import { useBrowserOnly } from "./useBrowserOnly";

export function RentalCheckoutForm() {
  useBrowserOnly();
  const params = useSearchParams();
  const { rent, getRental, now } = useRentals();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Rental | null>(null);

  const slug = params.get("film");
  const title = useMemo(() => (slug ? getTitle(slug) : undefined), [slug]);
  const existing = title ? getRental(title.slug) : null;

  if (!title || !canRentTitle(title) || !title.rentalPriceSek) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-white/75">
        <h1 className="font-serif text-3xl text-white">Ingen film vald</h1>
        <p className="mt-3">Öppna en film i katalogen och välj att hyra den i 48 timmar.</p>
        <Link href="/film" className="mt-6 inline-flex text-[#e8b86d]">
          Till katalogen
        </Link>
      </div>
    );
  }

  const film = title;
  const price = title.rentalPriceSek;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@")) {
      setError("Ange en giltig e-postadress för testkontot.");
      return;
    }
    const rental = rent({
      slug: film.slug,
      title: film.title,
      priceSek: price,
      email,
    });
    setReceipt(rental);
  }

  if (receipt) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">Kvitto · testhyra</p>
        <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Hyran är aktiv</h1>
        <p className="mt-3 text-sm leading-6 text-white/70">
          Ingen riktig betalning genomfördes. Hyran sparas i webbläsaren och gäller i {RENTAL_HOURS}{" "}
          timmar från köpet.
        </p>
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-white/50">Hyrd film</p>
          <p className="mt-1 font-serif text-2xl text-white">{receipt.title}</p>
          <p className="mt-2 text-lg text-[#f7efe0]">{formatSek(receipt.priceSek)}</p>
          <p className="mt-3 text-sm text-[#e8b86d]">{rentalStatusLabel(receipt, now)}</p>
          <p className="mt-2 text-sm text-white/60">Testkonto: {receipt.email}</p>
          <p className="mt-2 text-sm text-white/60">
            Gäller till {new Date(receipt.expiresAt).toLocaleString("sv-SE")}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/film/${receipt.slug}`}
            className="rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
          >
            Titta nu
          </Link>
          <Link
            href="/film/hyrfilmer"
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm text-white"
          >
            Mina hyrfilmer
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">Hyrkassa · irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Hyr filmen i 48 timmar</h1>
      <p className="mt-3 text-sm leading-6 text-white/70">
        Det här är ett testläge. Ingen kortbetalning genomförs. Hyran sparas i webbläsaren så att du
        direkt kan låsa upp just den här filmen.
      </p>

      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
        <p className="text-sm text-white/50">Vald film</p>
        <p className="mt-1 font-serif text-2xl text-white">{title.title}</p>
        <p className="mt-2 text-lg text-[#f7efe0]">{formatSek(price)}</p>
        <p className="mt-2 text-sm text-white/60">
          Åtkomst i {RENTAL_HOURS} timmar, reklamfritt i upp till 4K.
        </p>
        {existing ? (
          <p className="mt-3 text-sm text-[#e8b86d]">
            Du har redan en aktiv hyra: {rentalStatusLabel(existing, now)}. En ny hyra startar om de 48
            timmarna.
          </p>
        ) : null}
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
          Bekräfta hyra för {formatSek(price)}
        </button>
      </form>
    </div>
  );
}
