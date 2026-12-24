# IRLGamers Spelnyheter

Svensk spelnyhetssajt för **irlgamers.com**. Här finns nyheter, recensioner, esport, guider och en spelkalender med kommande släpp.

## Köra lokalt

```bash
npm install
npm run dev
```

Öppna [http://localhost:3000](http://localhost:3000).

## Sidor

- `/` — startsida med huvudnyhet, senaste nytt, hetast just nu, sök och filter
- `/nyheter/[slug]` — artikelsida med brödtext, faktaruta, betyg för recensioner och relaterade artiklar
- `/kalender` — kommande spelsläpp med plattformsfilter
- `/nedladdningar` — nedladdning av `autounattend.xml` med guide för Windows-installationen
- `/film` och äldre filmsidor omdirigeras till `/`

## Lägga till innehåll

Artiklar ligger i `src/data/articles.ts`. Spelsläpp ligger i `src/data/releases.ts`. Lägg till ett nytt objekt i rätt lista, med unik `slug`, så dyker innehållet upp på sajten.

## Bygga

```bash
npm run lint
npm run build
```

Redo att deployas på Vercel.
