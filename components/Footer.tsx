import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#050608]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-serif text-base text-[#f3e6c8]">IRLGamers Film</p>
          <p>Svenska filmer och serier på irlgamers.com/film</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/film" className="hover:text-white">
            Katalog
          </Link>
          <Link href="/film/planer" className="hover:text-white">
            Planer
          </Link>
          <Link href="/film/hyrfilmer" className="hover:text-white">
            Mina hyrfilmer
          </Link>
          <Link href="/film/konto" className="hover:text-white">
            Mitt konto
          </Link>
        </div>
        <p>Demokatalog med exempelströmmar. Ingen riktig betalning.</p>
      </div>
    </footer>
  );
}
