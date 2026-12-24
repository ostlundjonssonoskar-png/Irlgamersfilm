import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import Stripe from "stripe";

export const WINDOWS_XML_COOKIE = "windows_xml_access";
export const WINDOWS_XML_PRODUCT = "windows-xml";
export const DEFAULT_WINDOWS_XML_PRICE_SEK = 49;

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;
const TOKEN_TTL_MS = COOKIE_MAX_AGE_SECONDS * 1000;

type DownloadTokenPayload = {
  v: 1;
  paid: true;
  product: typeof WINDOWS_XML_PRODUCT;
  exp: number;
  sid?: string;
  mode: "stripe" | "test";
};

let stripeClient: Stripe | null = null;

export function getWindowsXmlPriceSek(): number {
  const raw = process.env.WINDOWS_XML_PRICE_SEK?.trim();
  if (!raw) {
    return DEFAULT_WINDOWS_XML_PRICE_SEK;
  }

  const parsed = Number(raw.replace(",", "."));
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return DEFAULT_WINDOWS_XML_PRICE_SEK;
  }

  return Math.round(parsed * 100) / 100;
}

export function getWindowsXmlPriceOre(): number {
  return Math.round(getWindowsXmlPriceSek() * 100);
}

export function formatPriceSek(price = getWindowsXmlPriceSek()): string {
  if (Number.isInteger(price)) {
    return `${price} kr`;
  }

  return `${price.toFixed(2).replace(".", ",")} kr`;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

export function isTestCheckoutEnabled(): boolean {
  return !isStripeConfigured();
}

function getDownloadTokenSecret(): string {
  return (
    process.env.DOWNLOAD_TOKEN_SECRET?.trim() ||
    process.env.STRIPE_SECRET_KEY?.trim() ||
    "irlgamers-dev-download-token"
  );
}

function encodePayload(payload: DownloadTokenPayload): string {
  return Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
}

function signPayload(encodedPayload: string): string {
  return createHmac("sha256", getDownloadTokenSecret()).update(encodedPayload).digest("base64url");
}

function safeEqual(left: string, right: string): boolean {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function createDownloadToken(options: {
  mode: "stripe" | "test";
  sessionId?: string;
}): string {
  const payload: DownloadTokenPayload = {
    v: 1,
    paid: true,
    product: WINDOWS_XML_PRODUCT,
    exp: Date.now() + TOKEN_TTL_MS,
    mode: options.mode,
    sid: options.sessionId,
  };
  const encodedPayload = encodePayload(payload);
  return `${encodedPayload}.${signPayload(encodedPayload)}`;
}

export function verifyDownloadToken(token: string | undefined | null): boolean {
  if (!token) {
    return false;
  }

  const separator = token.lastIndexOf(".");
  if (separator <= 0) {
    return false;
  }

  const encodedPayload = token.slice(0, separator);
  const signature = token.slice(separator + 1);
  if (!encodedPayload || !signature || !safeEqual(signature, signPayload(encodedPayload))) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as Partial<DownloadTokenPayload>;
    return (
      payload.v === 1 &&
      payload.paid === true &&
      payload.product === WINDOWS_XML_PRODUCT &&
      typeof payload.exp === "number" &&
      payload.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export function getDownloadCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  };
}

export async function setDownloadAccessCookie(options: {
  mode: "stripe" | "test";
  sessionId?: string;
}) {
  const cookieStore = await cookies();
  cookieStore.set(WINDOWS_XML_COOKIE, createDownloadToken(options), getDownloadCookieOptions());
}

export async function hasDownloadAccessCookie(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifyDownloadToken(cookieStore.get(WINDOWS_XML_COOKIE)?.value);
}

export function getStripeClient(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY saknas.");
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }

  return stripeClient;
}

export function getRequestOrigin(request: Request): string {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (forwardedHost) {
    const host = forwardedHost.split(",")[0]?.trim();
    const proto = forwardedProto?.split(",")[0]?.trim() || (process.env.NODE_ENV === "production" ? "https" : "http");
    if (host) {
      return `${proto}://${host}`;
    }
  }

  const origin = request.headers.get("origin");
  if (origin) {
    return origin;
  }

  return new URL(request.url).origin;
}

export async function verifyPaidCheckoutSession(sessionId: string): Promise<boolean> {
  if (!isStripeConfigured() || !sessionId.startsWith("cs_")) {
    return false;
  }

  try {
    const session = await getStripeClient().checkout.sessions.retrieve(sessionId);
    return session.payment_status === "paid" && session.metadata?.product === WINDOWS_XML_PRODUCT;
  } catch {
    return false;
  }
}

export async function resolveDownloadAccess(request: Request): Promise<{
  allowed: boolean;
  sessionId?: string;
}> {
  if (await hasDownloadAccessCookie()) {
    return { allowed: true };
  }

  const sessionId = new URL(request.url).searchParams.get("session_id")?.trim();
  if (sessionId && (await verifyPaidCheckoutSession(sessionId))) {
    return { allowed: true, sessionId };
  }

  return { allowed: false };
}

export function swedishError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
