import {
  isStripeConfigured,
  setDownloadAccessCookie,
  swedishError,
  verifyPaidCheckoutSession,
} from "@/lib/windows-xml-payment";

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id")?.trim();

  if (!sessionId) {
    return swedishError("Saknar sessions-id från betalningen.", 400);
  }

  if (!isStripeConfigured()) {
    return swedishError("Stripe är inte konfigurerat. Använd testkassan.", 400);
  }

  const paid = await verifyPaidCheckoutSession(sessionId);
  if (!paid) {
    return swedishError("Betalningen kunde inte verifieras.", 402);
  }

  await setDownloadAccessCookie({ mode: "stripe", sessionId });

  return Response.json({
    paid: true,
    message: "Betalning godkänd – din fil är upplåst",
  });
}
