import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-[#ff4d3a]">irlgamers.com</p>
      <h1 className="mt-3 font-display text-5xl text-white">Sidan finns inte</h1>
      <p className="mt-4 text-white/70">Artikeln eller sidan kunde inte hittas på IRLGamers Spelnyheter.</p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-[#ff4d3a] px-5 py-2.5 text-sm font-semibold text-white"
      >
        Till startsidan
      </Link>
    </div>
  );
}
