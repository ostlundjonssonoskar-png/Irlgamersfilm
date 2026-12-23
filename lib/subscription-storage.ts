import type { Subscription } from "./types";

export const SUBSCRIPTION_KEY = "irlgamers-film-prenumeration";

export function readSubscription(): Subscription | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SUBSCRIPTION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Subscription;
    if (!parsed?.planId || !parsed?.period) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function writeSubscription(subscription: Subscription | null) {
  if (typeof window === "undefined") return;
  if (!subscription) {
    window.localStorage.removeItem(SUBSCRIPTION_KEY);
    return;
  }
  window.localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(subscription));
}
