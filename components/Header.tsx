"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useRentals } from "./RentalProvider";
import { useSubscription } from "./SubscriptionProvider";
import { useBrowserOnly } from "./useBrowserOnly";

const NAV = [
  { href: "/film", label: "Katalog" },
  { href: "/film/planer", label: "Planer" },
  { href: "/film/hyrfilmer", label: "Mina hyrfilmer" },
  { href: "/film/konto", label: "Konto" },
];

function HeaderPlan() {
  useBrowserOnly();
  const { plan } = useSubscription();
  const { active } = useRentals();
  const rentalLabel =
    active.length === 0 ? null : active.length === 1 ? "1 aktiv hyra" : `${active.length} aktiva hyror`;
  return (
    <div className="hidden text-right text-xs text-white/60 sm:block">
      <div className="uppercase tracking-[0.18em] text-[#e8b86d]">irlgamers.com/film</div>
      <div>{plan ? plan.name : "Ingen aktiv plan"}</div>
      {rentalLabel ? <div className="text-[#e8b86d]">{rentalLabel}</div> : null}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07080b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/film" className="flex items-baseline gap-2">
          <span className="font-serif text-xl tracking-tight text-[#f3e6c8]">IRLGamers</span>
          <span className="rounded-full bg-[#e8b86d] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1a1208]">
            Film
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {NAV.map((item) => {
            const active =
              item.href === "/film"
                ? pathname === "/" ||
                  pathname === "/film" ||
                  (pathname.startsWith("/film/") &&
                    !pathname.startsWith("/film/planer") &&
                    !pathname.startsWith("/film/konto") &&
                    !pathname.startsWith("/film/kassa") &&
                    pathname !== "/film/hyra" &&
                    !pathname.startsWith("/film/hyrfilmer"))
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-2.5 py-1.5 transition sm:px-3 ${
                  active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <Suspense fallback={<div className="hidden h-8 w-36 sm:block" />}>
          <HeaderPlan />
        </Suspense>
      </div>
    </header>
  );
}
