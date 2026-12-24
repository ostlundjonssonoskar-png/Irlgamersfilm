"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { UnattendPreview } from "@/components/UnattendPreview";

type WindowsXmlCheckoutProps = {
  paid: boolean;
  testMode: boolean;
  priceLabel: string;
  filename: string;
  downloadHref: string;
  sizeLabel: string;
  bytes: number;
  sessionId?: string;
  xml?: string;
};

export function WindowsXmlCheckout({
  paid,
  testMode,
  priceLabel,
  filename,
  downloadHref,
  sizeLabel,
  bytes,
  sessionId,
  xml,
}: WindowsXmlCheckoutProps) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [showTestCheckout, setShowTestCheckout] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(Boolean(sessionId) && !paid);

  useEffect(() => {
    if (!sessionId || paid) {
      return;
    }

    const checkoutSessionId = sessionId;
    let cancelled = false;

    async function verifyPayment() {
      setVerifying(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/checkout/windows-xml/verify?session_id=${encodeURIComponent(checkoutSessionId)}`,
        );
        const data = (await response.json()) as { error?: string };

        if (!response.ok) {
          throw new Error(data.error || "Betalningen kunde inte verifieras.");
        }

        if (!cancelled) {
          router.replace("/nedladdningar");
          router.refresh();
        }
      } catch (verifyError) {
        if (!cancelled) {
          setError(verifyError instanceof Error ? verifyError.message : "Betalningen kunde inte verifieras.");
          setVerifying(false);
        }
      }
    }

    void verifyPayment();

    return () => {
      cancelled = true;
    };
  }, [paid, router, sessionId]);

  async function startCheckout() {
    setBusy(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout/windows-xml", { method: "POST" });
      const data = (await response.json()) as { url?: string; testMode?: boolean; error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Betalningen kunde inte startas.");
      }

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      if (data.testMode) {
        setShowTestCheckout(true);
        setBusy(false);
        return;
      }

      throw new Error("Betalningen kunde inte startas.");
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : "Betalningen kunde inte startas.");
      setBusy(false);
    }
  }

  async function completeTestPayment() {
    setBusy(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout/windows-xml/test", { method: "POST" });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Testbetalningen misslyckades.");
      }

      router.refresh();
    } catch (testError) {
      setError(testError instanceof Error ? testError.message : "Testbetalningen misslyckades.");
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#10131a]">
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#ff4d3a]">Windows unattend</p>
            <h2 className="mt-2 font-display text-3xl text-white sm:text-4xl">{filename}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Oförändrad XML-fil för Windows-installation. Efter betalning laddar du ner den och
              lägger den i Windows-mappen, alltså roten på installationsmediet.
            </p>
            <dl className="mt-5 flex flex-wrap gap-3 text-sm">
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filnamn</dt>
                <dd>{filename}</dd>
              </div>
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filformat</dt>
                <dd>XML</dd>
              </div>
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Filstorlek</dt>
                <dd>{sizeLabel}</dd>
              </div>
              <div className="rounded-full border border-white/15 px-3 py-1 text-white/80">
                <dt className="sr-only">Pris</dt>
                <dd>{priceLabel} – engångsbetalning</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#08090d] p-5">
            {paid ? (
              <>
                <p className="text-sm font-semibold text-emerald-300">Betalning godkänd – din fil är upplåst</p>
                <p className="mt-2 text-sm text-white/60">Nedladdningen sparas alltid som {filename}.</p>
                <a
                  href={downloadHref}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#ff4d3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#ff6a59]"
                >
                  Ladda ner autounattend.xml
                </a>
                <p className="mt-3 text-xs leading-5 text-white/45">
                  {bytes} byte · application/xml
                </p>
              </>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.16em] text-[#ff4d3a]">Låst nedladdning</p>
                <p className="mt-2 font-display text-3xl text-white">{priceLabel}</p>
                <p className="mt-1 text-sm text-white/60">Engångsbetalning. Filen låses upp direkt efter köpet.</p>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-white/70">
                  <li>Oförändrad {filename}</li>
                  <li>Nedladdning och XML-förhandsvisning</li>
                  <li>Steg-för-steg-guide för Windows-mappen</li>
                </ul>
                {verifying ? (
                  <p className="mt-4 text-sm text-white/70">Verifierar betalningen…</p>
                ) : (
                  <button
                    type="button"
                    onClick={() => void startCheckout()}
                    disabled={busy}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#ff4d3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#ff6a59] disabled:cursor-wait disabled:opacity-70"
                  >
                    {busy ? "Öppnar kassan…" : `Betala ${priceLabel} & lås upp filen`}
                  </button>
                )}
                {error ? <p className="mt-3 text-sm text-[#ffb3aa]">{error}</p> : null}
              </>
            )}
          </div>
        </div>
      </section>

      {!paid && showTestCheckout ? (
        <section className="rounded-3xl border border-amber-300/30 bg-amber-300/10 p-5 sm:p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-amber-200">Testkassa</p>
          <h3 className="mt-2 font-display text-3xl text-white">Testläge – lägg till STRIPE_SECRET_KEY för skarpa betalningar</h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
            Ingen riktig betalning dras. Bekräfta den simulerade betalningen på {priceLabel} så låses
            samma nedladdning upp som efter ett skarpt Stripe-köp.
          </p>
          <button
            type="button"
            onClick={() => void completeTestPayment()}
            disabled={busy}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#08090d] hover:bg-white/90 disabled:cursor-wait disabled:opacity-70"
          >
            {busy ? "Bekräftar…" : `Simulera betalning på ${priceLabel}`}
          </button>
        </section>
      ) : null}

      {!paid && testMode && !showTestCheckout ? (
        <p className="text-sm text-white/50">
          Testläge är aktivt eftersom STRIPE_SECRET_KEY saknas. Skarpa betalningar kräver den nyckeln.
        </p>
      ) : null}

      {paid && xml ? <UnattendPreview xml={xml} /> : null}
    </div>
  );
}
