import type { Metadata } from "next";
import { UnattendPreview } from "@/components/UnattendPreview";
import { getUnattendFile, UNATTEND_FILENAME, UNATTEND_HREF } from "@/lib/unattend";

export const metadata: Metadata = {
  title: "Nedladdningar",
  description:
    "Ladda ner autounattend.xml till Windows-installationen. Filen hoppar över hårdvarukrav, skapar ett lokalt Admin-konto och automatiserar första starten.",
};

const STEPS = [
  {
    title: "Ladda ner filen",
    body: "Klicka på Ladda ner autounattend.xml. Spara filen med exakt det namnet, utan att byta filändelse.",
  },
  {
    title: "Öppna Windows-installationsmappen",
    body: "Använd USB-minnet eller mappen där Windows-installationen ligger. Det är roten, samma plats som setup.exe.",
  },
  {
    title: "Lägg in autounattend.xml",
    body: "Kopiera filen till den mappen. Windows Setup letar efter autounattend.xml i roten och läser den automatiskt när installationen startar.",
  },
  {
    title: "Starta installationen",
    body: "Starta datorn från USB-minnet eller kör setup.exe. Filen styr sedan de steg som beskrivs nedan.",
  },
];

const FACTS = [
  {
    title: "Hoppar över hårdvarukrav",
    body: "Microsoft-Windows-LabConfig stänger av kontrollen av TPM, Secure Boot, processor och minne, så installationen kan fortsätta på datorer som annars stoppas.",
  },
  {
    title: "Hoppar över Microsoft-konto och nätverk",
    body: "BypassNRO skrivs in i registret och online-kontosidorna döljs, så du kan gå vidare utan Microsoft-konto och utan nätverk under första starten.",
  },
  {
    title: "Skapar ett lokalt Admin-konto",
    body: "Ett lokalt konto med namnet Admin läggs i gruppen Administrators utan lösenord. Licensvillkoren godkänns automatiskt.",
  },
  {
    title: "Stänger av konsumentfunktioner",
    body: "Windows Consumer Features stängs av. Under specialiseringssteget körs också C:\\Windows\\Setup\\Scripts\\install_resolve.cmd.",
  },
];

export default function DownloadsPage() {
  const file = getUnattendFile();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.22em] text-[#ff4d3a]">Nedladdningar</p>
      <h1 className="mt-3 font-display text-4xl text-white sm:text-5xl">Windows-fil för installation</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-white/70">
        Här laddar du ner <span className="text-white">autounattend.xml</span>, en svarsfil som
        Windows Setup läser automatiskt. Lägg filen i roten på Windows-installationsmappen eller
        USB-minnet, så slipper du flera manuella steg under installationen.
      </p>

      <section className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#10131a]">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#ff4d3a]">Windows unattend</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">{UNATTEND_FILENAME}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Oförändrad XML-fil för Windows-installation. Ladda ner den och lägg den i
              Windows-mappen, alltså roten på installationsmediet.
            </p>
            <dl className="mt-5 flex flex-wrap gap-3 text-sm">
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filnamn</dt>
                <dd>{UNATTEND_FILENAME}</dd>
              </div>
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filformat</dt>
                <dd>XML</dd>
              </div>
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filstorlek</dt>
                <dd>{file.sizeLabel}</dd>
              </div>
            </dl>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#08090d] p-5">
            <p className="text-sm text-white/60">Nedladdningen sparas alltid som {UNATTEND_FILENAME}.</p>
            <a
              href={UNATTEND_HREF}
              download={UNATTEND_FILENAME}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#ff4d3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#ff6a59]"
            >
              Ladda ner autounattend.xml
            </a>
            <p className="mt-3 text-xs leading-5 text-white/45">
              {file.bytes} byte · application/xml
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl text-white">Så använder du filen</h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-white/60">
          Filen ska ligga i Windows-mappen innan installationen startar. Följ stegen i ordning.
        </p>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-white/10 bg-[#10131a] p-5">
              <p className="font-display text-2xl text-[#ff4d3a]">{index + 1}</p>
              <h3 className="mt-2 font-display text-2xl text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl text-white">Vad filen gör</h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-white/60">
          Kort översikt av inställningarna i autounattend.xml.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {FACTS.map((fact) => (
            <article key={fact.title} className="rounded-2xl border border-white/10 bg-[#10131a] p-5">
              <h3 className="font-display text-2xl text-white">{fact.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/70">{fact.body}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="mt-8 rounded-2xl border border-[#ff4d3a]/30 bg-[#ff4d3a]/10 px-5 py-4 text-sm leading-7 text-white/80">
        Admin-kontot skapas utan lösenord. Sätt ett lösenord direkt efter installationen.
        Skriptet <span className="text-white">install_resolve.cmd</span> ingår inte i den här
        nedladdningen. Om filen saknas på sökvägen C:\Windows\Setup\Scripts\ kan det steget
        misslyckas. Setup kan också installera Windows på en tillgänglig partition automatiskt.
      </aside>

      <section className="mt-10">
        <UnattendPreview xml={file.xml} />
      </section>
    </div>
  );
}
