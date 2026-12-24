"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Nyheter" },
  { href: "/kalender", label: "Spelkalender" },
  { href: "/nedladdningar", label: "Nedladdningar" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08090d]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-tight text-white">IRLGamers</span>
          <span className="rounded-full bg-[#ff4d3a] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
            Spelnyheter
          </span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/nyheter")
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 transition ${
                  active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <p className="hidden text-xs uppercase tracking-[0.18em] text-white/45 lg:block">irlgamers.com</p>
        <button
          type="button"
          className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-white md:hidden"
          aria-expanded={open}
          aria-controls="mobilmeny"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Stäng" : "Meny"}
        </button>
      </div>
      {open ? (
        <nav id="mobilmeny" className="border-t border-white/10 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl bg-white/5 px-3 py-2 text-sm text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
