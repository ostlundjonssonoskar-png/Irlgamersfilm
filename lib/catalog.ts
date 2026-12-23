import type { ClipId, Episode, Genre, Title } from "./types";

const CLIPS: ClipId[] = ["norr", "stad", "kust", "skog"];

function clipFor(index: number): ClipId {
  return CLIPS[index % CLIPS.length];
}

function episodes(
  seriesSlug: string,
  season: number,
  items: Array<[string, string, number]>,
): Episode[] {
  return items.map(([title, synopsis, durationMin], index) => ({
    id: `${seriesSlug}-s${season}e${index + 1}`,
    season,
    number: index + 1,
    title,
    synopsis,
    durationMin,
    clip: clipFor(season + index),
  }));
}

export const GENRES: Genre[] = [
  "Drama",
  "Komedi",
  "Thriller",
  "Romantik",
  "Kriminal",
  "Äventyr",
  "Familj",
  "Dokumentär",
];

export const TITLES: Title[] = [
  {
    slug: "nattag-till-kiruna",
    kind: "film",
    title: "Nattåg till Kiruna",
    tagline: "En natt. Ett tåg. Ett beslut som inte går att ta tillbaka.",
    synopsis:
      "När nattåget lämnar Stockholm sitter tre främlingar i samma vagn. Framme i Kiruna måste en av dem välja mellan sanningen och det liv hen byggt upp i söder.",
    year: 2024,
    genres: ["Drama", "Thriller"],
    durationMin: 108,
    rating: "Från 15 år",
    clip: "norr",
    featured: true,
    rentalPriceSek: 49,
  },
  {
    slug: "sommar-vid-siljan",
    kind: "film",
    title: "Sommar vid Siljan",
    tagline: "Två gamla vänner. En stuga. En sommar som förändrar allt.",
    synopsis:
      "Elin återvänder till barndomens Dalarna för att sälja familjens stuga. Där möter hon barndomsvännen Jonas, och sommaren blir längre än någon av dem planerat.",
    year: 2023,
    genres: ["Romantik", "Drama"],
    durationMin: 102,
    rating: "Från 7 år",
    clip: "kust",
    rentalPriceSek: 39,
  },
  {
    slug: "skuggor-over-gamla-stan",
    kind: "film",
    title: "Skuggor över Gamla stan",
    tagline: "Stockholm sover aldrig. Inte heller skulderna.",
    synopsis:
      "En arkivarie hittar ett brev från 1912 som pekar ut en nu levande familj. Ju mer hon gräver, desto närmare kommer någon som vill att historien förblir begravd.",
    year: 2025,
    genres: ["Thriller", "Kriminal"],
    durationMin: 114,
    rating: "Från 15 år",
    clip: "stad",
    rentalPriceSek: 49,
  },
  {
    slug: "fika-med-farfar",
    kind: "film",
    title: "Fika med farfar",
    tagline: "Kanelbullar, tystnad och det som aldrig blev sagt.",
    synopsis:
      "När farfar glömmer mer för varje vecka bestämmer sig barnbarnet Maja för att spela in deras fikastunder. Det blir en varm och knasig resa genom tre generationer.",
    year: 2022,
    genres: ["Komedi", "Familj"],
    durationMin: 96,
    rating: "Barntillåten",
    clip: "skog",
    rentalPriceSek: 39,
  },
  {
    slug: "isbrytaren",
    kind: "film",
    title: "Isbrytaren",
    tagline: "Bottenviken fryser. Tiden gör det inte.",
    synopsis:
      "Besättningen på isbrytaren Freja får ett nödanrop från en forskningsstation. Stormen slår till, och kaptenen måste välja vilka som kan räddas före gryningen.",
    year: 2021,
    genres: ["Äventyr", "Thriller"],
    durationMin: 111,
    rating: "Från 11 år",
    clip: "norr",
    rentalPriceSek: 39,
  },
  {
    slug: "midnattssolens-barn",
    kind: "film",
    title: "Midnattssolens barn",
    tagline: "När solen aldrig går ner blir sanningen svår att gömma.",
    synopsis:
      "I en by ovanför polcirkeln försvinner en tonåring under midsommar. Syskonen börjar nysta i byns tystnad medan ljuset aldrig släpper taget.",
    year: 2024,
    genres: ["Drama"],
    durationMin: 119,
    rating: "Från 15 år",
    clip: "norr",
    rentalPriceSek: 49,
  },
  {
    slug: "laset-i-skargarden",
    kind: "film",
    title: "Låset i skärgården",
    tagline: "Alla öar har en dörr. Inte alla ska öppnas.",
    synopsis:
      "En sommarvikarie på en lanthandel i ytterskärgården hittar en nyckel utan namn. Snart knackar både grannar och främlingar på, och tidvattnet tar med sig mer än tång.",
    year: 2020,
    genres: ["Thriller", "Drama"],
    durationMin: 104,
    rating: "Från 11 år",
    clip: "kust",
    rentalPriceSek: 39,
  },
  {
    slug: "vinterbadarna",
    kind: "film",
    title: "Vinterbadarna",
    tagline: "Kallsupar, vänskap och ett dopp för mycket.",
    synopsis:
      "Fyra kollegor startar en vinterbadklubb för att rädda kontoret från nedläggning. Planen håller tills kommunalrådet också vill hoppa i.",
    year: 2023,
    genres: ["Komedi"],
    durationMin: 98,
    rating: "Från 7 år",
    clip: "kust",
    rentalPriceSek: 39,
  },
  {
    slug: "koket-pa-hornsgatan",
    kind: "film",
    title: "Köket på Hornsgatan",
    tagline: "En stjärnkrog. En ny kock. En kväll som avgör allt.",
    synopsis:
      "När stjärnkocken blir sjuk får praktikanten Nora ta över kvällsserveringen. Recensenten sitter redan vid fönsterbordet.",
    year: 2025,
    genres: ["Drama", "Komedi"],
    durationMin: 101,
    rating: "Från 7 år",
    clip: "stad",
    rentalPriceSek: 49,
  },
  {
    slug: "sista-farjan-fran-visby",
    kind: "film",
    title: "Sista färjan från Visby",
    tagline: "Hon har en biljett. Han har ett skäl att stanna.",
    synopsis:
      "På väg hem efter en begravning missar Liv sista färjan. Natten i Visby blir ett möte med en man som känner hennes familj bättre än hon själv.",
    year: 2022,
    genres: ["Romantik", "Drama"],
    durationMin: 107,
    rating: "Från 11 år",
    clip: "kust",
    rentalPriceSek: 39,
  },
  {
    slug: "tunnelbanan",
    kind: "serie",
    title: "Tunnelbanan",
    tagline: "Under Stockholm går fler spår än de som syns på kartan.",
    synopsis:
      "Kriminalinspektör Amina Shah tar över ett kallt fall efter att en väska hittats på perrongen i T-Centralen. Varje avsnitt följer en ny linje, och samma natt.",
    year: 2024,
    genres: ["Kriminal", "Thriller"],
    rating: "Från 15 år",
    clip: "stad",
    featured: true,
    seasons: [
      {
        number: 1,
        title: "Säsong 1",
        episodes: episodes("tunnelbanan", 1, [
          ["Perrong 2", "En väska utan ägare startar jakten under rusningstid.", 46],
          ["Röda linjen", "Ett vittne kliver av vid Liljeholmen och försvinner.", 44],
          ["Spärren", "Amina hittar ett SL-kort som tillhör någon som dödförklarats.", 47],
          ["Sista tåget", "Nattens sista avgång blir en fälla.", 49],
        ]),
      },
      {
        number: 2,
        title: "Säsong 2",
        episodes: episodes("tunnelbanan", 2, [
          ["Grön linje norrut", "Ett nytt fall speglar det gamla, men staden har bytt ansikte.", 45],
          ["Bytet i Fridhemsplan", "Amina tvingas lita på den person hon misstänkte mest.", 46],
          ["Under Hjulsta", "Ett övergivet skyddsrum rymmer mer än damm.", 48],
          ["Ändstation", "Sanningen kommer upp i dagsljus, men inte utan pris.", 52],
        ]),
      },
    ],
  },
  {
    slug: "kolonilotten",
    kind: "serie",
    title: "Kolonilotten",
    tagline: "Små land. Stora grannfejder.",
    synopsis:
      "När ett kolonilottsområde i Malmö hotas av bygge sluter sig odlarna samman. Tills någon börjar flytta gränspinnarna om nätterna.",
    year: 2023,
    genres: ["Komedi", "Drama"],
    rating: "Från 7 år",
    clip: "skog",
    seasons: [
      {
        number: 1,
        title: "Säsong 1",
        episodes: episodes("kolonilotten", 1, [
          ["Första spadtaget", "Nyinflyttade Sara får lotten ingen annan ville ha.", 32],
          ["Rabarberkriget", "Två grannar bråkar om en planta som stått där i tjugo år.", 31],
          ["Midsommarfesten", "Alla tar med något. Någon tar med en hemlighet.", 34],
          ["Skördetid", "Kommunens besked kommer samma dag som frosten.", 35],
        ]),
      },
      {
        number: 2,
        title: "Säsong 2",
        episodes: episodes("kolonilotten", 2, [
          ["Nya stadgar", "Föreningen röstar, och vänskaper spricker.", 33],
          ["Växthuset", "Ett lån, ett löfte och ett krossat glas.", 32],
          ["Torkan", "Vattnet tar slut. Tålamodet också.", 31],
          ["Öppet hus", "Området öppnar grindarna, men inte för vem som helst.", 36],
        ]),
      },
    ],
  },
  {
    slug: "norrskenspatrullen",
    kind: "serie",
    title: "Norrskenspatrullen",
    tagline: "Fyra vänner. En fjällstation. Ett ljus som inte borde röra sig.",
    synopsis:
      "En grupp unga forskare på en station i Abisko fångar ett norrsken som beter sig fel. Serien blandar äventyr, vänskap och stillsam spänning.",
    year: 2025,
    genres: ["Äventyr", "Familj"],
    rating: "Från 11 år",
    clip: "norr",
    seasons: [
      {
        number: 1,
        title: "Säsong 1",
        episodes: episodes("norrskenspatrullen", 1, [
          ["Första natten", "Teamet anländer och instrumenten slår i taket.", 38],
          ["Spår i snön", "Någon har gått runt stationen utan att lämna fotspår in.", 37],
          ["Radiotystnad", "Kontakten med Kiruna bryts mitt i en mätning.", 39],
          ["Ljuset vänder", "Norrskenet pekar mot en plats som inte finns på kartan.", 41],
        ]),
      },
    ],
  },
  {
    slug: "redaktionen",
    kind: "serie",
    title: "Redaktionen",
    tagline: "Deadline klockan 16. Skvaller klockan 16.01.",
    synopsis:
      "På en lokal morgontidning i Örebro kämpar reportrarna med klick, kommunpolitik och en chefredaktör som hellre vill göra podd.",
    year: 2022,
    genres: ["Komedi"],
    rating: "Från 7 år",
    clip: "stad",
    seasons: [
      {
        number: 1,
        title: "Säsong 1",
        episodes: episodes("redaktionen", 1, [
          ["Förstasidan", "En praktikant råkar publicera fel bild. Den blir viral.", 28],
          ["Kommunfullmäktige", "Ingen vill bevaka mötet. Alla vill veta vad som sades.", 29],
          ["Insändaren", "En anonym insändare pekar ut halva redaktionen.", 27],
          ["Tryckstopp", "Pressarna stannar, och tidningen måste ut ändå.", 30],
        ]),
      },
      {
        number: 2,
        title: "Säsong 2",
        episodes: episodes("redaktionen", 2, [
          ["Poddstudion", "Chefredaktören bygger studio i fikarummet.", 28],
          ["Granskningen", "Ett tips om bygglov visar sig gälla ägarfamiljen.", 31],
          ["Sommarvikarien", "En känd influencer tar över nöjessidorna.", 27],
          ["Jubileet", "Tidningen fyller 80. Budgeten räcker till tårta.", 32],
        ]),
      },
    ],
  },
  {
    slug: "kustbevakarna",
    kind: "serie",
    title: "Kustbevakarna",
    tagline: "Västkusten är vacker. Och full av last som inte ska synas.",
    synopsis:
      "En dokumentär serie som följer kustbevakningen under ett år, från räddningsinsatser i dimma till kontroller av fritidsbåtar i skymningen.",
    year: 2021,
    genres: ["Dokumentär", "Äventyr"],
    rating: "Från 7 år",
    clip: "kust",
    seasons: [
      {
        number: 1,
        title: "Säsong 1",
        episodes: episodes("kustbevakarna", 1, [
          ["Dimma över Marstrand", "Ett larm går när sikten är nästan noll.", 42],
          ["Nattpatrull", "Besättningen bordar en båt utan lanternor.", 40],
          ["Räddningen", "Två kajakpaddlare driver ut mot öppet vatten.", 41],
          ["Hamnkontroll", "En rutininspektion blir kvällens största fall.", 43],
        ]),
      },
    ],
  },
];

export function getTitle(slug: string): Title | undefined {
  return TITLES.find((title) => title.slug === slug);
}

export function getFeatured(): Title[] {
  return TITLES.filter((title) => title.featured);
}

export function searchTitles(query: string, kind: "alla" | Title["kind"], genre: Genre | "Alla"): Title[] {
  const needle = query.trim().toLocaleLowerCase("sv-SE");
  return TITLES.filter((title) => {
    if (kind !== "alla" && title.kind !== kind) return false;
    if (genre !== "Alla" && !title.genres.includes(genre)) return false;
    if (!needle) return true;
    const haystack = [title.title, title.tagline, title.synopsis, ...title.genres]
      .join(" ")
      .toLocaleLowerCase("sv-SE");
    return haystack.includes(needle);
  });
}

export function clipSources(clip: ClipId) {
  return {
    "720p": `/videos/${clip}-720.mp4`,
    "1080p": `/videos/${clip}-1080.mp4`,
    "4K": `/videos/${clip}-2160.mp4`,
    poster: `/posters/${clip}.jpg`,
  };
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest} min`;
  if (rest === 0) return `${hours} tim`;
  return `${hours} tim ${rest} min`;
}

export function titleMeta(title: Title): string {
  if (title.kind === "film") {
    return `${title.year} · ${formatDuration(title.durationMin ?? 0)} · ${title.rating}`;
  }
  const seasons = title.seasons?.length ?? 0;
  const seasonLabel = seasons === 1 ? "1 säsong" : `${seasons} säsonger`;
  return `${title.year} · ${seasonLabel} · ${title.rating}`;
}
