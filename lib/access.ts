import { qualityHeight } from "./plans";
import type { Plan } from "./plans";
import type { Quality, Rental, Title } from "./types";

export type PlaybackGrant = {
  source: "plan" | "rental";
  ads: boolean;
  maxHeight: number;
  quality: Quality;
  label: string;
};

export function isRentalActive(rental: Rental | null | undefined, now = Date.now()): boolean {
  if (!rental) return false;
  return new Date(rental.expiresAt).getTime() > now;
}

export function remainingMs(rental: Rental, now = Date.now()): number {
  return Math.max(0, new Date(rental.expiresAt).getTime() - now);
}

export function formatRemaining(ms: number): string {
  if (ms <= 0) return "0 min";
  const totalMinutes = Math.floor(ms / 60000);
  if (totalMinutes < 1) return "mindre än 1 min";
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return `${minutes} min`;
  return `${hours} h ${minutes} min`;
}

export function rentalStatusLabel(rental: Rental, now = Date.now()): string {
  return `Aktiv hyra · ${formatRemaining(remainingMs(rental, now))} kvar`;
}

export function canRentTitle(title: Title): boolean {
  return title.kind === "film" && typeof title.rentalPriceSek === "number";
}

export function findRental(rentals: Rental[], slug: string): Rental | null {
  return rentals.find((rental) => rental.slug === slug) ?? null;
}

export function activeRentals(rentals: Rental[], now = Date.now()): Rental[] {
  return rentals
    .filter((rental) => isRentalActive(rental, now))
    .sort((a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime());
}

function qualityFromHeight(maxHeight: number): Quality {
  if (maxHeight >= 2160) return "4K";
  if (maxHeight >= 1080) return "1080p";
  return "720p";
}

function planGrant(plan: Plan): PlaybackGrant {
  return {
    source: "plan",
    ads: plan.ads,
    maxHeight: plan.maxHeight,
    quality: plan.quality,
    label: `Aktiv plan: ${plan.name}${plan.ads ? " · reklam ingår" : " · reklamfritt"}`,
  };
}

function rentalGrant(rental: Rental, now = Date.now()): PlaybackGrant {
  return {
    source: "rental",
    ads: false,
    maxHeight: 2160,
    quality: "4K",
    label: rentalStatusLabel(rental, now),
  };
}

export function getPlaybackGrant(
  title: Title,
  plan: Plan | null,
  rental: Rental | null,
  now = Date.now(),
): PlaybackGrant | null {
  const rentalActive = title.kind === "film" && isRentalActive(rental, now);

  if (plan && rentalActive && rental) {
    const fromPlan = planGrant(plan);
    const fromRental = rentalGrant(rental, now);
    const maxHeight = Math.max(fromPlan.maxHeight, fromRental.maxHeight);
    const ads = fromPlan.ads && fromRental.ads;
    return {
      source: fromPlan.maxHeight >= fromRental.maxHeight && !fromPlan.ads ? "plan" : "rental",
      ads,
      maxHeight,
      quality: qualityFromHeight(maxHeight),
      label: ads
        ? fromPlan.label
        : `${rentalStatusLabel(rental, now)} · reklamfritt upp till ${qualityFromHeight(maxHeight)}`,
    };
  }

  if (plan) return planGrant(plan);
  if (rentalActive && rental) return rentalGrant(rental, now);
  return null;
}

export function qualityAllowedForGrant(grant: PlaybackGrant | null, quality: Quality): boolean {
  if (!grant) return false;
  return qualityHeight(quality) <= grant.maxHeight;
}

export function catalogAccessLabel(
  title: Title,
  plan: Plan | null,
  rental: Rental | null,
  now = Date.now(),
): string {
  if (title.kind === "film" && isRentalActive(rental, now) && rental) {
    return rentalStatusLabel(rental, now);
  }
  if (plan) {
    return title.kind === "film" ? "Ingår i din plan" : "Ingår i plan";
  }
  if (title.kind === "film" && title.rentalPriceSek) {
    return `Ingår i plan / Hyr från ${title.rentalPriceSek} kr`;
  }
  return "Ingår i plan";
}
