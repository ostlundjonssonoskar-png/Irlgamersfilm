import type { BillingPeriod, PlanId, Quality } from "./types";

export type Plan = {
  id: PlanId;
  name: string;
  quality: Quality;
  maxHeight: number;
  ads: boolean;
  monthlyPrice: number;
  yearlyPrice: number;
  summary: string;
  features: string[];
};

export const PLANS: Plan[] = [
  {
    id: "720p",
    name: "720p med reklam",
    quality: "720p",
    maxHeight: 720,
    ads: true,
    monthlyPrice: 29,
    yearlyPrice: 100,
    summary: "Full katalog i 720p. Reklam visas före och under uppspelning.",
    features: [
      "Alla svenska filmer och serier",
      "Max 720p",
      "Reklaminslag före och under visning",
      "En skärm i taget",
    ],
  },
  {
    id: "1080p",
    name: "1080p",
    quality: "1080p",
    maxHeight: 1080,
    ads: false,
    monthlyPrice: 79,
    yearlyPrice: 300,
    summary: "Skarp Full HD utan reklam.",
    features: [
      "Alla svenska filmer och serier",
      "Upp till 1080p",
      "Helt reklamfritt",
      "Två skärmar samtidigt",
    ],
  },
  {
    id: "4k",
    name: "4K",
    quality: "4K",
    maxHeight: 2160,
    ads: false,
    monthlyPrice: 130,
    yearlyPrice: 500,
    summary: "Högsta bildkvalitet, reklamfritt.",
    features: [
      "Alla svenska filmer och serier",
      "Upp till 4K",
      "Helt reklamfritt",
      "Fyra skärmar samtidigt",
    ],
  },
];

export const QUALITY_ORDER: Quality[] = ["720p", "1080p", "4K"];

export function getPlan(id: PlanId): Plan {
  const plan = PLANS.find((item) => item.id === id);
  if (!plan) {
    throw new Error(`Okänd plan: ${id}`);
  }
  return plan;
}

export function priceFor(plan: Plan, period: BillingPeriod): number {
  return period === "year" ? plan.yearlyPrice : plan.monthlyPrice;
}

export function yearlySavings(plan: Plan): number {
  return plan.monthlyPrice * 12 - plan.yearlyPrice;
}

export function qualityHeight(quality: Quality): number {
  if (quality === "4K") return 2160;
  if (quality === "1080p") return 1080;
  return 720;
}

export function qualityAllowed(plan: Plan | null, quality: Quality): boolean {
  if (!plan) return false;
  return qualityHeight(quality) <= plan.maxHeight;
}

export function formatSek(amount: number): string {
  return `${amount} kr`;
}

export function periodLabel(period: BillingPeriod): string {
  return period === "year" ? "år" : "mån";
}
