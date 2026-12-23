import type { Platform, Release } from "./types";

export const RELEASES: Release[] = [
  {
    slug: "fable",
    title: "Fable",
    releaseDate: "2027-02-18",
    platforms: ["Xbox", "PC"],
    genre: "Actionrollspel",
    publisher: "Xbox Game Studios",
    description:
      "Playgrounds nya Fable siktar på en ljusare, mer lekfull fantasyvärld med moralval, humor och ett Albion som går att forma.",
    cover: "forest",
  },
  {
    slug: "resident-evil-requiem",
    title: "Resident Evil Requiem",
    releaseDate: "2027-02-27",
    platforms: ["PlayStation", "Xbox", "PC"],
    genre: "Skräck, action",
    publisher: "Capcom",
    description:
      "Capcoms nästa stora Resident Evil blandar överlevnadsskräck med mer öppen utforskning och ett nytt huvudspår i seriens mytologi.",
    cover: "dusk",
  },
  {
    slug: "marvels-wolverine",
    title: "Marvel's Wolverine",
    releaseDate: "2027-03-12",
    platforms: ["PlayStation"],
    genre: "Action",
    publisher: "Sony Interactive Entertainment",
    description:
      "Insomniacs Wolverine är ett mer brutalt, närgånget actionäventyr med fokus på Logan, klorna och en mörkare Marvel-ton.",
    cover: "ember",
  },
  {
    slug: "state-of-decay-3",
    title: "State of Decay 3",
    releaseDate: "2027-03-25",
    platforms: ["Xbox", "PC"],
    genre: "Överlevnad",
    publisher: "Xbox Game Studios",
    description:
      "Undead Labs bygger vidare på basbyggande, permadeath och samarbete i en mer levande, farligare zombieödemark.",
    cover: "moss",
  },
  {
    slug: "pokemon-wind-waves",
    title: "Pokémon-uppföljare för Switch 2",
    releaseDate: "2027-04-16",
    platforms: ["Nintendo"],
    genre: "Rollspel",
    publisher: "The Pokémon Company",
    description:
      "Nästa stora Pokémon-äventyr är planerat för Switch 2, med ny region, nya varelser och ett tempo anpassat för både TV och handhållen skärm.",
    cover: "ocean",
  },
  {
    slug: "control-resonant",
    title: "Control Resonant",
    releaseDate: "2027-04-29",
    platforms: ["PlayStation", "Xbox", "PC"],
    genre: "Actionäventyr",
    publisher: "Remedy Entertainment",
    description:
      "Remedy återvänder till Control-universumet med en ny berättelse, mer rörelsefrihet och den studiokänsla som gjort serien unik.",
    cover: "violet",
  },
  {
    slug: "intergalactic",
    title: "Intergalactic: The Heretic Prophet",
    releaseDate: "2027-05-20",
    platforms: ["PlayStation"],
    genre: "Actionäventyr",
    publisher: "Sony Interactive Entertainment",
    description:
      "Naughty Dogs rymdäventyr följer en prisjägare i ett stiliserat universum, med studiokänd regi och tung berättarfokus.",
    cover: "neon-city",
  },
  {
    slug: "doom-the-dark-ages-expansion",
    title: "DOOM: The Dark Ages – nytt kapitel",
    releaseDate: "2027-05-07",
    platforms: ["PlayStation", "Xbox", "PC"],
    genre: "Förstapersonsskjutare",
    publisher: "Bethesda Softworks",
    description:
      "id Software utökar The Dark Ages med ett nytt kapitel, nya vapen och mer av den tunga, medeltida DOOM-känslan.",
    cover: "steel",
  },
  {
    slug: "norrsken-switch-2",
    title: "Norrsken – Switch 2-utgåva",
    releaseDate: "2027-01-22",
    platforms: ["Nintendo"],
    genre: "Äventyr, pussel",
    publisher: "Studio Norrsken",
    description:
      "Den svenska indiepärlan kommer till Switch 2 med handhållen anpassning, kortare laddtider och stöd för viloläge.",
    cover: "frost",
  },
  {
    slug: "forza-horizon-next",
    title: "Nästa Forza Horizon",
    releaseDate: "2027-06-10",
    platforms: ["Xbox", "PC"],
    genre: "Racing",
    publisher: "Xbox Game Studios",
    description:
      "Playground Games nästa öppna racingvärld väntas bjuda på ny region, mer dynamiskt väder och fortsatt stark festivalstämning.",
    cover: "gold",
  },
  {
    slug: "helldivers-2-stor-uppdatering",
    title: "Helldivers 2 – stor säsongsuppdatering",
    releaseDate: "2027-01-15",
    platforms: ["PlayStation", "PC"],
    genre: "Samarbetsskjutare",
    publisher: "Sony Interactive Entertainment",
    description:
      "Arrowhead inleder året med en stor uppdatering: ny fiendefront, nya stratagem och justeringar av svårighetsgraden.",
    cover: "circuit",
  },
  {
    slug: "hollow-knight-silksong-switch-2",
    title: "Hollow Knight: Silksong – Switch 2-läge",
    releaseDate: "2027-02-05",
    platforms: ["Nintendo", "PC"],
    genre: "Metroidvania",
    publisher: "Team Cherry",
    description:
      "Team Cherry släpper ett förbättrat Switch 2-läge med högre bildfrekvens och skarpare bild för Hornets äventyr.",
    cover: "dusk",
  },
];

export function getUpcomingReleases(platform: Platform | "Alla" = "Alla"): Release[] {
  return RELEASES.filter((release) =>
    platform === "Alla" ? true : release.platforms.includes(platform),
  ).sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
}

export function getNextReleases(limit = 4): Release[] {
  return getUpcomingReleases("Alla").slice(0, limit);
}
