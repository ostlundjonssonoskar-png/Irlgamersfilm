import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-[#e8b86d]">irlgamers.com/film</p>
      <h1 className="mt-3 font-serif text-4xl text-[#f7efe0]">Sidan finns inte</h1>
      <p className="mt-4 text-white/70">Titeln eller sidan kunde inte hittas i IRLGamers Film.</p>
      <Link
        href="/film"
        className="mt-8 inline-flex rounded-full bg-[#e8b86d] px-5 py-2.5 text-sm font-semibold text-[#1a1208]"
      >
        Till katalogen
      </Link>
    </div>
  );
}
