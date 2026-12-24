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
- `/nedladdningar` — betalvägg och nedladdning av `autounattend.xml` med guide för Windows-installationen
- `/film` och äldre filmsidor omdirigeras till `/`

## Windows-fil och Stripe

`autounattend.xml` ligger i `private/` och serveras bara via `GET /api/downloads/autounattend` efter betalning. Standardpriset är **49 kr** som engångsbetalning.

Om `STRIPE_SECRET_KEY` saknas kör sajten en testkassa så att hela flödet går att prova lokalt.

Miljövariabler för skarp Stripe:

- `STRIPE_SECRET_KEY` — krävs för skarpa betalningar
- `WINDOWS_XML_PRICE_SEK` — valfritt pris i kronor, fallback `49`
- `DOWNLOAD_TOKEN_SECRET` — valfri HMAC-hemlighet för nedladdningscookien; om den saknas används `STRIPE_SECRET_KEY`

## Lägga till innehåll

Artiklar ligger i `src/data/articles.ts`. Spelsläpp ligger i `src/data/releases.ts`. Lägg till ett nytt objekt i rätt lista, med unik `slug`, så dyker innehållet upp på sajten.

## Bygga

```bash
npm run lint
npm run build
```

Redo att deployas på Vercel.
