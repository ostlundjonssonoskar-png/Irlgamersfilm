import {
  WINDOWS_XML_PRODUCT,
  formatPriceSek,
  getRequestOrigin,
  getStripeClient,
  getWindowsXmlPriceOre,
  getWindowsXmlPriceSek,
  isStripeConfigured,
  isTestCheckoutEnabled,
  swedishError,
} from "@/lib/windows-xml-payment";

export async function POST(request: Request) {
  const priceSek = getWindowsXmlPriceSek();

  if (isTestCheckoutEnabled()) {
    return Response.json({
      testMode: true,
      priceSek,
      priceLabel: formatPriceSek(priceSek),
    });
  }

  if (!isStripeConfigured()) {
    return swedishError("Betalningen kunde inte startas.", 500);
  }

  try {
    const origin = getRequestOrigin(request);
    const stripe = getStripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "sv",
      success_url: `${origin}/nedladdningar?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/nedladdningar`,
      metadata: {
        product: WINDOWS_XML_PRODUCT,
      },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "sek",
            unit_amount: getWindowsXmlPriceOre(),
            product_data: {
              name: "autounattend.xml",
              description: "Windows-svarsfil för installation. Engångsbetalning.",
            },
          },
        },
      ],
    });

    if (!session.url) {
      return swedishError("Stripe returnerade ingen kassa-URL.", 502);
    }

    return Response.json({ url: session.url, priceSek, priceLabel: formatPriceSek(priceSek) });
  } catch {
    return swedishError("Kunde inte skapa Stripe-kassan. Försök igen.", 502);
  }
}
