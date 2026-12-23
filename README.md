# IRLGamers Film

Svensk streamingsajt för **irlgamers.com/film**. Katalogen innehåller svenska filmer och serier med avsnitt, en videospelare med kvalitetsväljare och tre prenumerationsplaner.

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
- `/film/konto` — aktiv plan, sparad i webbläsaren

## Planer

| Plan | Månad | År | Uppspelning |
| --- | --- | --- | --- |
| 720p med reklam | 29 kr | 100 kr | Max 720p, reklam före och under visning |
| 1080p | 79 kr | 300 kr | Upp till 1080p, reklamfritt |
| 4K | 130 kr | 500 kr | Upp till 4K, reklamfritt |

Planen sparas i `localStorage` så att du kan byta nivå och direkt se skillnaden i spelaren.

## Bygga

```bash
npm run lint
npm run build
```

Redo att deployas på Vercel.
