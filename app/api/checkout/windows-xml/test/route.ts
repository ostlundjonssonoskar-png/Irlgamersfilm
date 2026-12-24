import {
  isTestCheckoutEnabled,
  setDownloadAccessCookie,
  swedishError,
} from "@/lib/windows-xml-payment";

export async function POST() {
  if (!isTestCheckoutEnabled()) {
    return swedishError("Testkassan är avstängd när Stripe är konfigurerat.", 403);
  }

  await setDownloadAccessCookie({ mode: "test" });

  return Response.json({
    paid: true,
    testMode: true,
    message: "Betalning godkänd – din fil är upplåst",
  });
}
