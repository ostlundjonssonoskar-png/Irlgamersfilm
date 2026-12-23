const DATE = new Intl.DateTimeFormat("sv-SE", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const SHORT_DATE = new Intl.DateTimeFormat("sv-SE", {
  day: "numeric",
  month: "short",
});

const WEEKDAY = new Intl.DateTimeFormat("sv-SE", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatDate(iso: string): string {
  return DATE.format(new Date(`${iso}T12:00:00`));
}

export function formatShortDate(iso: string): string {
  return SHORT_DATE.format(new Date(`${iso}T12:00:00`));
}

export function formatWeekday(iso: string): string {
  return WEEKDAY.format(new Date(`${iso}T12:00:00`));
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min läsning`;
}

export function formatScore(score: number): string {
  return score.toFixed(1).replace(".", ",");
}
