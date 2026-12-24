import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#05060a]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-white/60 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <p className="font-display text-xl text-white">IRLGamers Spelnyheter</p>
          <p className="mt-2 leading-6">
            Svenska spelnyheter, recensioner, esport och guider på irlgamers.com. Snabbt, läsbart och
            byggt för både mobil och stor skärm.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="hover:text-white">
            Startsida
          </Link>
          <Link href="/kalender" className="hover:text-white">
            Spelkalender
          </Link>
          <Link href="/nedladdningar" className="hover:text-white">
            Nedladdningar
          </Link>
        </div>
        <p className="max-w-xs leading-6">
          Artiklarna är redaktionellt exempelmaterial. Inga riktiga köp eller användarkonton.
        </p>
      </div>
    </footer>
  );
}
