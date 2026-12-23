"use client";

import Image from "next/image";
import Link from "next/link";
import { catalogAccessLabel } from "@/lib/access";
import { clipSources, titleMeta } from "@/lib/catalog";
import type { Title } from "@/lib/types";
import { useRentals } from "./RentalProvider";
import { useSubscription } from "./SubscriptionProvider";

export function TitleCard({ title }: { title: Title }) {
  const poster = clipSources(title.clip).poster;
  const { plan } = useSubscription();
  const { getRental, now, ready } = useRentals();
  const rental = getRental(title.slug);
  const accessLabel = ready
    ? catalogAccessLabel(title, plan, rental, now)
    : title.kind === "film"
      ? "Hyrfilm eller plan"
      : "Ingår i plan";
  const rented = Boolean(rental);

  return (
    <Link
      href={`/film/${title.slug}`}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-0.5 hover:border-[#e8b86d]/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={poster}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-[#e8b86d]">
          {title.kind === "film" ? "Film" : "Serie"}
        </span>
        {rented ? (
          <span className="absolute right-3 top-3 rounded-full bg-[#e8b86d] px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1a1208]">
            Hyrd
          </span>
        ) : title.kind === "film" && title.rentalPriceSek ? (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-1 text-[11px] text-white/85">
            Hyr {title.rentalPriceSek} kr
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-serif text-xl text-white">{title.title}</h3>
          <p className="mt-1 text-xs text-white/70">{titleMeta(title)}</p>
        </div>
      </div>
      <div className="px-4 py-3">
        <p className="line-clamp-2 text-sm text-white/70">{title.tagline}</p>
        <p className={`mt-2 text-xs ${rented ? "text-[#e8b86d]" : "text-white/55"}`}>{accessLabel}</p>
      </div>
    </Link>
  );
}
