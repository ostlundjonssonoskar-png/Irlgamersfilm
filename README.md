# IRLGamers Film

Svensk streamingsajt för **irlgamers.com/film**. Katalogen innehåller svenska filmer och serier med avsnitt, en videospelare med kvalitetsväljare, tre prenumerationsplaner och 48-timmars hyrfilm. Uppspelning kräver en aktiv plan eller, för filmer, en aktiv hyra.

## Köra lokalt

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000) eller [http://localhost:3000/film](http://localhost:3000/film).

## Sidor

- `/` och `/film` — startsida och katalog
- `/film/[slug]` — detaljsida med spelare, och för serier säsong och avsnitt
- `/film/planer` — prenumerationsplaner, månadsvis eller årsvis
- `/film/kassa` — testkassa utan riktig betalning
- `/film/hyra` — testhyra av en film i 48 timmar
- `/film/hyrfilmer` — aktiva hyror och återstående tid
- `/film/konto` — aktiv plan och hyror, sparade i webbläsaren

## Planer

| Plan | Månad | År | Uppspelning |
| --- | --- | --- | --- |
| 720p med reklam | 29 kr | 100 kr | Max 720p, reklam före och under visning |
| 1080p | 79 kr | 300 kr | Upp till 1080p, reklamfritt |
| 4K | 130 kr | 500 kr | Upp till 4K, reklamfritt |

Planen sparas i `localStorage` så att du kan byta nivå och direkt se skillnaden i spelaren.

## Hyrfilm

Varje film har ett hyrpris, 39 kr eller 49 kr. Hyran gäller i 48 timmar från köpet, sparas lokalt med `expiresAt` och låser upp just den filmen reklamfritt i upp till 4K. När tiden går ut visas betalväggen igen.

## Bygga

```bash
npm run lint
npm run build
```

Redo att deployas på Vercel.
