export type TitleKind = "film" | "serie";

export type Genre =
  | "Drama"
  | "Komedi"
  | "Thriller"
  | "Romantik"
  | "Kriminal"
  | "Äventyr"
  | "Familj"
  | "Dokumentär";

export type ClipId = "norr" | "stad" | "kust" | "skog";

export type Quality = "720p" | "1080p" | "4K";

export type PlanId = "720p" | "1080p" | "4k";

export type BillingPeriod = "month" | "year";

export type Episode = {
  id: string;
  season: number;
  number: number;
  title: string;
  synopsis: string;
  durationMin: number;
  clip: ClipId;
};

export type Season = {
  number: number;
  title: string;
  episodes: Episode[];
};

export type Title = {
  slug: string;
  kind: TitleKind;
  title: string;
  tagline: string;
  synopsis: string;
  year: number;
  genres: Genre[];
  durationMin?: number;
  rating: string;
  clip: ClipId;
  featured?: boolean;
  rentalPriceSek?: number;
  seasons?: Season[];
};

export type Subscription = {
  planId: PlanId;
  period: BillingPeriod;
  startedAt: string;
  email: string;
};

export type Rental = {
  slug: string;
  title: string;
  priceSek: number;
  email: string;
  startedAt: string;
  expiresAt: string;
};
