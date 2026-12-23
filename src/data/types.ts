export const CATEGORIES = ["Nyheter", "Recensioner", "Esport", "Guider"] as const;
export const PLATFORMS = ["PC", "PlayStation", "Xbox", "Nintendo"] as const;

export type Category = (typeof CATEGORIES)[number];
export type Platform = (typeof PLATFORMS)[number];

export type CoverId =
  | "neon-city"
  | "frost"
  | "arena"
  | "forest"
  | "circuit"
  | "dusk"
  | "ember"
  | "ocean"
  | "violet"
  | "steel"
  | "moss"
  | "gold";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export type Review = {
  score: number;
  verdict: string;
  plus: string[];
  minus: string[];
};

export type Fact = {
  label: string;
  value: string;
};

export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: Category;
  platforms: Platform[];
  author: string;
  publishedAt: string;
  readingMinutes: number;
  featured?: boolean;
  hot?: boolean;
  cover: CoverId;
  game?: string;
  facts: Fact[];
  body: ArticleBlock[];
  review?: Review;
  related: string[];
};

export type Release = {
  slug: string;
  title: string;
  releaseDate: string;
  platforms: Platform[];
  genre: string;
  publisher: string;
  description: string;
  cover: CoverId;
};
