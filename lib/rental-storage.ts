import type { Rental } from "./types";

export const RENTALS_KEY = "irlgamers-film-hyror";
export const RENTAL_HOURS = 48;
export const RENTAL_DURATION_MS = RENTAL_HOURS * 60 * 60 * 1000;

function isRental(value: unknown): value is Rental {
  if (!value || typeof value !== "object") return false;
  const rental = value as Rental;
  return Boolean(
    rental.slug &&
      rental.title &&
      typeof rental.priceSek === "number" &&
      rental.email &&
      rental.startedAt &&
      rental.expiresAt,
  );
}

export function readRentals(): Rental[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RENTALS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRental);
  } catch {
    return [];
  }
}

export function writeRentals(rentals: Rental[]) {
  if (typeof window === "undefined") return;
  if (rentals.length === 0) {
    window.localStorage.removeItem(RENTALS_KEY);
    return;
  }
  window.localStorage.setItem(RENTALS_KEY, JSON.stringify(rentals));
}

export function createRental(input: {
  slug: string;
  title: string;
  priceSek: number;
  email: string;
  now?: Date;
}): Rental {
  const startedAt = input.now ?? new Date();
  return {
    slug: input.slug,
    title: input.title,
    priceSek: input.priceSek,
    email: input.email,
    startedAt: startedAt.toISOString(),
    expiresAt: new Date(startedAt.getTime() + RENTAL_DURATION_MS).toISOString(),
  };
}
