import type { Article, Category, Platform } from "./types";

export const ARTICLES: Article[] = [
  {
    slug: "game-awards-2026-vinnare-och-trailers",
    title: "The Game Awards 2026: vinnarna, överraskningarna och trailers som satte tonen",
    dek: "Årets stora spelgala bjöd på tydliga vinnare, ett par oväntade avslöjanden och en tydlig signal om vart 2027 är på väg.",
    category: "Nyheter",
    platforms: ["PC", "PlayStation", "Xbox", "Nintendo"],
    author: "Mira Ek",
    publishedAt: "2026-12-12",
    readingMinutes: 7,
    featured: true,
    hot: true,
    cover: "gold",
    game: "The Game Awards",
    facts: [
      { label: "Evenemang", value: "The Game Awards 2026" },
      { label: "Plats", value: "Los Angeles" },
      { label: "Årets spel", value: "Grand Theft Auto VI" },
      { label: "Svensk vinkel", value: "Stark indie-närvaro och esportpriser" },
    ],
    body: [
      {
        type: "paragraph",
        text: "När ljuset släcktes i Peacock Theater stod det snabbt klart att 2026 års Game Awards skulle handla om mer än statyetter. Publiken fick en kväll där storspel, indies och esport delade scen på ett sätt som kändes mer genomtänkt än på flera år. För svenska spelare blev kvällen också en påminnelse om hur tätt den globala spelkalendern sitter ihop med det vi faktiskt spelar hemma i soffan.",
      },
      { type: "heading", text: "Årets spel och de tunga kategorierna" },
      {
        type: "paragraph",
        text: "Grand Theft Auto VI tog hem Årets spel efter en höst där spelet dominerat både försäljning och samtal. Juryn lyfte den levande staden, det förbättrade berättartempot och hur väl spelet fungerar både som ensamäventyr och som samtalsämne. I kategorin bästa regi gick priset till samma produktion, medan bästa berättelse landade hos ett mer lågmält, karaktärsdrivet äventyr som överraskade många tippare.",
      },
      {
        type: "list",
        items: [
          "Årets spel: Grand Theft Auto VI",
          "Bästa regi: Grand Theft Auto VI",
          "Bästa indie: ett nordiskt pusseläventyr med stark kritiksuccé",
          "Bästa esportspel: Counter-Strike 2",
          "Bästa pågående spel: Fortnite, som fortsätter att förnya säsongerna",
        ],
      },
      { type: "heading", text: "Trailers som faktiskt flyttade nålar" },
      {
        type: "paragraph",
        text: "Mellan priserna rullade en rad trailers. Det som fastnade var inte de längsta klippen, utan de som visade spelbar vardag: en Nintendo-trailer med tydlig Switch 2-prestanda, en Xbox-visning där Game Pass-titlar fick ta plats utan att be om ursäkt, och ett PC-släpp som vågade visa gränssnitt i stället för bara explosioner. Flera studior valde att spara releasedatum till januari, vilket gör vårens kalender ovanligt tät.",
      },
      {
        type: "quote",
        text: "Det bästa med kvällen var att spelen fick tala genom hur de spelas, inte bara genom hur de ser ut i en trettio sekunder lång trailer.",
      },
      { type: "heading", text: "Vad det betyder för svenska spelare" },
      {
        type: "paragraph",
        text: "För den som spelar brett blev galan en bra karta. PlayStation-ägare fick bekräftat att flera exklusiva uppföljare siktar mot 2027. Xbox fortsätter att prata ekosystem snarare än en enda låda. Nintendo höll sig kort men konkret. På PC var budskapet att optimering och modstöd säljer lika bra som grafik. Vi kommer att följa upp varje stor trailer med egna genomgångar här på IRLGamers Spelnyheter.",
      },
      {
        type: "paragraph",
        text: "Nästa steg för redaktionen är att beta av vårens släpplista, testa de titlar som redan går att spela och hålla koll på hur esportscenen reagerar på prisregnet. Galan är över. Spelen tar vid.",
      },
    ],
    related: [
      "recension-grand-theft-auto-vi",
      "nintendo-direct-switch-2-varen-2027",
      "xbox-game-pass-varen-2027",
    ],
  },
  {
    slug: "recension-grand-theft-auto-vi",
    title: "Recension: Grand Theft Auto VI är större, vassare och mer levande än väntat",
    dek: "Rockstars nya Vice City är ett tekniskt kraftprov med starka huvudpersoner, men tempot kräver tålamod i de första timmarna.",
    category: "Recensioner",
    platforms: ["PlayStation", "Xbox"],
    author: "Jonas Lind",
    publishedAt: "2026-12-08",
    readingMinutes: 9,
    hot: true,
    cover: "neon-city",
    game: "Grand Theft Auto VI",
    facts: [
      { label: "Utvecklare", value: "Rockstar Games" },
      { label: "Utgivare", value: "Rockstar Games" },
      { label: "Plattformar", value: "PlayStation 5, Xbox Series X/S" },
      { label: "Testad på", value: "PlayStation 5" },
      { label: "Genre", value: "Action, öppen värld" },
    ],
    review: {
      score: 9.2,
      verdict:
        "Ett generationsdefinierande öppet världsäventyr med stark kemi mellan huvudpersonerna och en stad som känns bebodd. Några sega inledande uppdrag hindrar det från att bli omedelbart perfekt.",
      plus: [
        "Vice City känns som en plats, inte bara en karta",
        "Jason och Lucia bär berättelsen med trovärdig kemi",
        "Körning, skjutande och vardagssystem sitter ihop",
        "Ljudbilden och radion håller extremt hög klass",
      ],
      minus: [
        "De första timmarna är mer styrda än väntat",
        "Vissa sidouppdrag upprepar samma jaktstruktur",
        "Menyerna kunde varit snabbare på konsol",
      ],
    },
    body: [
      {
        type: "paragraph",
        text: "Det tar ungefär tjugo minuter innan Grand Theft Auto VI slutar kännas som en trailer och börjar kännas som ett spel. En fuktig kväll, neon som speglas i asfalten och två personer som redan från start har mer att förlora än att vinna. Rockstar har byggt en stad som belönar nyfikenhet, men också ett uppdragsupplägg som vill lära ut sina system innan det släpper greppet.",
      },
      { type: "heading", text: "En stad som reagerar" },
      {
        type: "paragraph",
        text: "Vice City är spelets egentliga huvudperson. Trafiken beter sig olika beroende på stadsdel och tid på dygnet. Folk filmar, bråkar, säljer och flyr. Det är lätt att fastna i att bara köra, lyssna på radio och se hur ett bråk på ett torg sprider sig. Den öppna världen är mer reaktiv än i GTA V, och det märks särskilt när ett till synes litet beslut får konsekvenser flera uppdrag senare.",
      },
      { type: "heading", text: "Två huvudpersoner, ett gemensamt tempo" },
      {
        type: "paragraph",
        text: "Att växla mellan Jason och Lucia fungerar bättre än många befarade. Uppdragen använder bytet för att visa samma händelse från två håll, inte bara för att variera kameran. Dialogen är vass utan att bli karikatyr, och spelet vågar vara stilla. Samtidigt är de första kapitlen mer linjära än seriens rykte. Den som vill ha total frihet direkt får vänta, men belöningen är en berättelse som faktiskt hinner landa.",
      },
      {
        type: "quote",
        text: "GTA VI är som bäst när det låter staden och relationen mellan Jason och Lucia göra jobbet, utan att varje minut måste explodera.",
      },
      { type: "heading", text: "Teknik, tempo och vem spelet passar" },
      {
        type: "paragraph",
        text: "På PlayStation 5 håller bildfrekvensen jämn i prestandaläget, medan grafikläget ger tyngre ljus och tätare folkmassor. Laddtiderna är korta nog att världen känns sammanhängande. Spelet är brutalt, satiriskt och ibland obekvämt, precis som serien alltid varit. För den som gillar öppna världar med stark regi är det här årets självklara storproduktion. För den som vill hoppa rakt in i kaos utan introduktion krävs lite mer tålamod.",
      },
    ],
    related: [
      "game-awards-2026-vinnare-och-trailers",
      "playstation-systemuppdatering-december",
      "guide-basta-installningarna-konsol-tv",
    ],
  },
  {
    slug: "nintendo-direct-switch-2-varen-2027",
    title: "Nintendo Direct: tre tunga Switch 2-släpp och en oväntad klassiker",
    dek: "Nintendo visade en vår fylld av first party-spel, tydligare bakåtkompatibilitet och ett samarbete som få hade på radarn.",
    category: "Nyheter",
    platforms: ["Nintendo"],
    author: "Alva Nyström",
    publishedAt: "2026-12-16",
    readingMinutes: 6,
    hot: true,
    cover: "ember",
    game: "Nintendo Switch 2",
    facts: [
      { label: "Sändning", value: "Nintendo Direct, december 2026" },
      { label: "Plattform", value: "Nintendo Switch 2" },
      { label: "Fokus", value: "Våren 2027" },
      { label: "Svenskt datum", value: "Flera titlar får EU-datum i januari" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Nintendos december-Direct var kort, tät och ovanligt konkret. I stället för att rada upp tjugo korta klipp valde bolaget att ge tre stora Switch 2-spel ordentligt med tid, plus ett bakåtkompatibelt lyft för utvalda Switch-klassiker. För svenska spelare är det mest intressanta att flera titlar redan har preliminära europeiska fönster.",
      },
      { type: "heading", text: "Tre first party-spel som bär våren" },
      {
        type: "paragraph",
        text: "Först ut var ett nytt 3D-äventyr i en färgglad värld där utforskning väger tyngre än poängjakt. Därefter kom en mer vuxen actiontitel med tajt närstrid och en berättelse som Nintendo beskrev som mer sammanhållen än tidigare experiment. Sist visades ett familjespel byggt för både TV och handhållen skärm, med lokalt flerspelarläge som faktiskt såg genomtänkt ut.",
      },
      {
        type: "list",
        items: [
          "Nytt 3D-äventyr med fokus på utforskning, vår 2027",
          "Actionspel med närstrid och tydligare berättelse, april 2027",
          "Familjespel för TV och handhållen skärm, maj 2027",
          "Utvalda Switch-klassiker får Switch 2-förbättringar",
        ],
      },
      { type: "heading", text: "Bakåtkompatibilitet med mer omsorg" },
      {
        type: "paragraph",
        text: "Nintendo bekräftade att ett urval Switch-spel får högre upplösning, stabilare bildfrekvens och kortare laddtider på Switch 2. Det är ingen generell magi för hela katalogen, men det är ett smart sätt att hålla biblioteket levande medan nya storproduktioner tar tid. Vi uppskattar också att Nintendo visade skillnaden sida vid sida, i stället för att bara lova förbättringar i en textruta.",
      },
      { type: "heading", text: "Vad vi saknade" },
      {
        type: "paragraph",
        text: "Directen sa nästan ingenting om onlinefunktioner, molnsparande eller hur Nintendo tänker kring tredjepartsstöd under 2027. Det gör vårens kalender spännande men ofullständig. Vi återkommer så fort europeiska datum och priser är satta, och vi testar Switch 2-läget så fort recensionsexemplar finns tillgängliga.",
      },
    ],
    related: [
      "recension-metroid-prime-4-beyond",
      "guide-switch-2-tv-och-handhallen",
      "game-awards-2026-vinnare-och-trailers",
    ],
  },
  {
    slug: "xbox-game-pass-varen-2027",
    title: "Xbox bekräftar vårens Game Pass-våg och tre dag ett-släpp",
    dek: "Microsoft vill göra våren 2027 till Game Pass starkaste period på länge, med både storproduktioner och mindre studios i samma fönster.",
    category: "Nyheter",
    platforms: ["Xbox", "PC"],
    author: "Erik Holm",
    publishedAt: "2026-12-18",
    readingMinutes: 5,
    cover: "moss",
    game: "Xbox Game Pass",
    facts: [
      { label: "Tjänst", value: "Xbox Game Pass" },
      { label: "Period", value: "Mars–maj 2027" },
      { label: "Dag ett-släpp", value: "Tre bekräftade titlar" },
      { label: "Plattformar", value: "Xbox Series X/S och PC" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Xbox har publicerat en första vårlista för Game Pass, och den är mer offensiv än höstens. Tre spel kommer dag ett, däribland en stor tredjepartstitel som tidigare bara ryktats till tjänsten. Samtidigt lyfter Microsoft fram mindre studios, vilket är välkommet efter ett år där samtalet ofta fastnat i de allra största namnen.",
      },
      { type: "heading", text: "Dag ett är fortfarande Game Pass vassaste argument" },
      {
        type: "paragraph",
        text: "För spelare som redan betalar för Game Pass är dag ett-släppen det som avgör om tjänsten känns nödvändig. Xbox säger att vårens tre titlar täcker action, rollspel och ett mer experimentellt samarbetsspel. Exakta datum kommer i januari, men bolaget lovar att inget av spelen ska behöva vänta bakom en extra betalvägg på konsol.",
      },
      {
        type: "list",
        items: [
          "Tre dag ett-släpp under mars till maj",
          "Minst fyra indiespel från Xbox-publicerade studios",
          "Utvalda EA- och tredjepartstitlar lämnar tjänsten i februari",
          "PC Game Pass får samma vårlista som konsol",
        ],
      },
      { type: "heading", text: "Vad som lämnar, och varför det spelar roll" },
      {
        type: "paragraph",
        text: "Som vanligt försvinner också spel. Xbox listar ett tiotal titlar som lämnar i februari, däribland två populära co-op-spel. Det är värt att spela klart dem i tid om de står på din lista. För svenska hushåll som delar ett konto är vårens fråga enkel: räcker de nya släppen för att motivera priset, eller blir det ett år av hopp mellan enskilda favoriter?",
      },
      {
        type: "paragraph",
        text: "Vi kommer att uppdatera listan när datumen är satta och testa de dag ett-släpp som faktiskt landar. Game Pass är som bäst när det går att planera, inte bara överraskas.",
      },
    ],
    related: [
      "guide-kom-igang-med-pc-game-pass",
      "game-awards-2026-vinnare-och-trailers",
      "steam-winter-sale-tre-indiespel",
    ],
  },
  {
    slug: "playstation-systemuppdatering-december",
    title: "PlayStation släpper decemberuppdatering med snabbare menyer och bättre sällskap",
    dek: "Sony putsar PS5-systemet inför julen: kortare starttider, tydligare partychatt och mer kontroll över vem som ser vad du spelar.",
    category: "Nyheter",
    platforms: ["PlayStation"],
    author: "Sara Qvist",
    publishedAt: "2026-12-19",
    readingMinutes: 4,
    cover: "ocean",
    game: "PlayStation 5",
    facts: [
      { label: "System", value: "PlayStation 5 och PS5 Pro" },
      { label: "Version", value: "Decemberuppdatering 2026" },
      { label: "Fokus", value: "Menyer, party och integritet" },
      { label: "Tillgänglighet", value: "Rullas ut globalt" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Sony har börjat rulla ut en systemuppdatering som inte ändrar hur spelen ser ut, men som kan ändra hur det känns att använda konsolen varje dag. Menyerna svarar snabbare, partychatten har fått tydligare ljudkontroller och integritetsinställningarna är lättare att hitta. Det är den sortens uppdatering som sällan syns i trailers, men som märks efter en vecka i soffan.",
      },
      { type: "heading", text: "Det här är nytt" },
      {
        type: "list",
        items: [
          "Snabbare växling mellan spel, hemskärm och kontrollcenter",
          "Separat volym för partychatt och spelljud direkt i snabbmenyn",
          "Tydligare val för vem som ser din aktivitet",
          "Förbättrad sökning bland installerade spel och media",
        ],
      },
      { type: "heading", text: "Varför det spelar roll just nu" },
      {
        type: "paragraph",
        text: "Julen är högsäsong för delade konsoler. När flera personer använder samma PS5 blir det snabbt stökigt med profiler, inbjudningar och ljud. Sony har lyssnat på den vardagen. Särskilt volymkontrollen för party är något svenska spelare efterfrågat länge, eftersom headset och TV-högtalare ofta används samtidigt.",
      },
      {
        type: "paragraph",
        text: "Uppdateringen kräver omstart och kan ta en stund beroende på lagringsutrymme. Vi rekommenderar att du installerar den innan storhelgen, särskilt om konsolen ska användas av fler än en person. Några större spelnyheter följde inte med paketet, men Sony antyder en ny visning i januari.",
      },
    ],
    related: [
      "recension-grand-theft-auto-vi",
      "guide-basta-installningarna-konsol-tv",
      "game-awards-2026-vinnare-och-trailers",
    ],
  },
  {
    slug: "steam-winter-sale-tre-indiespel",
    title: "Steam Winter Sale är igång – tre indiespel som förtjänar mer än en snabb blick",
    dek: "Rean är full av storproduktioner, men det är tre mindre spel som just nu ger mest spelglädje per krona.",
    category: "Nyheter",
    platforms: ["PC"],
    author: "Mira Ek",
    publishedAt: "2026-12-20",
    readingMinutes: 5,
    cover: "frost",
    game: "Steam Winter Sale",
    facts: [
      { label: "Butik", value: "Steam" },
      { label: "Period", value: "18 december 2026 – 2 januari 2027" },
      { label: "Fokus", value: "Indie och PC-exklusiva pärlor" },
      { label: "Tips", value: "Önskelista först, köp sedan" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Steam Winter Sale har startat, och som vanligt är frestelsen att fylla korgen med spel du aldrig hinner installera. I år är storproduktionerna billigare än någonsin, men det mest intressanta ligger en bit ner i listorna. Vi har spelat igenom tre indiespel som just nu är nedsatta och som håller längre än en kväll.",
      },
      { type: "heading", text: "Tre spel värda att lägga överst" },
      {
        type: "list",
        items: [
          "Ett nordiskt pusseläventyr där ljus och skugga styr hela kartan",
          "Ett kort, vasst actionspel med lokal co-op och hög svårighetsgrad",
          "En lugn stadsbyggare som belönar planering mer än tempo",
        ],
      },
      {
        type: "paragraph",
        text: "Det nordiska pusseläventyret är reans mest intressanta fynd. Det är vackert utan att bli stelt, och varje bana lär ut en ny idé utan långa textväggar. Actionspelet passar bäst med en vän i samma soffa eller via fjärrspel. Stadsbyggaren är det perfekta spelet för mellandagarna, när du vill ha något som går att pausa mitt i.",
      },
      { type: "heading", text: "Så handlar du smart under rean" },
      {
        type: "paragraph",
        text: "Lägg spelen på önskelistan först och vänta ett dygn. Steam visar ofta om ett pris faktiskt är årets lägsta. Undvik att köpa tidiga tillgångar bara för att rabatten ser stor ut. Och kolla systemkraven: flera av vinterns snyggaste indiespel kräver mer än en äldre bärbar dator klarar.",
      },
      {
        type: "paragraph",
        text: "Vi uppdaterar den här listan om fler dolda pärlor dyker upp innan rean stänger. Tills dess: spela det du redan äger en kväll, och köp sedan medvetet.",
      },
    ],
    related: [
      "guide-kom-igang-med-pc-game-pass",
      "recension-norrsken-indie",
      "xbox-game-pass-varen-2027",
    ],
  },
  {
    slug: "recension-metroid-prime-4-beyond",
    title: "Recension: Metroid Prime 4 Beyond är en värdig återkomst till den första personen",
    dek: "Samus är tillbaka i ett äventyr som vågar vara tyst, tungt och nyfiket. Några moderna bekvämligheter saknas, men känslan sitter.",
    category: "Recensioner",
    platforms: ["Nintendo"],
    author: "Alva Nyström",
    publishedAt: "2026-12-04",
    readingMinutes: 8,
    cover: "violet",
    game: "Metroid Prime 4: Beyond",
    facts: [
      { label: "Utvecklare", value: "Retro Studios" },
      { label: "Utgivare", value: "Nintendo" },
      { label: "Plattform", value: "Nintendo Switch och Switch 2" },
      { label: "Testad på", value: "Nintendo Switch 2" },
      { label: "Genre", value: "Actionäventyr, första person" },
    ],
    review: {
      score: 8.7,
      verdict:
        "En stämningsfull och välbyggd återkomst för Metroid Prime. Utforskningen är spelets stora styrka, även om tempot ibland blir mer försiktigt än samtida konkurrenter.",
      plus: [
        "Världen belönar att stanna upp och titta",
        "Samus rörelser känns tunga och precisa",
        "Switch 2-läget ger skarpare bild och stabilare tempo",
        "Bossarna kräver mer än att bara skjuta rakt fram",
      ],
      minus: [
        "Kartan kunde varit tydligare i de sista områdena",
        "Vissa uppgraderingar kommer sent",
        "Berättelsen tar lång tid på sig att öppna sig",
      ],
    },
    body: [
      {
        type: "paragraph",
        text: "Metroid Prime 4: Beyond börjar i tystnad. Ett skepp, en hjälmdisplay och en planet som inte ber om att bli förstådd på en gång. Retro Studios har byggt ett äventyr som litar på spelarens nyfikenhet. Det är inte alltid bekvämt, men det är precis den känsla serien behöver för att skilja sig från mer pratiga actionspel.",
      },
      { type: "heading", text: "Utforskning före spektakel" },
      {
        type: "paragraph",
        text: "Spelets bästa stunder är de där du går tillbaka till ett rum du trodde var färdigt och upptäcker en ny väg. Uppgraderingarna ändrar hur du läser miljön, inte bara hur hårt du slår. På Switch 2 är det här extra tydligt: högre upplösning gör detaljerna i väggar och vegetation mer läsbara, vilket faktiskt påverkar hur snabbt du hittar hemligheter.",
      },
      { type: "heading", text: "Strid som kräver läsning" },
      {
        type: "paragraph",
        text: "Striderna är mer metodiska än kaotiska. Fiender har tydliga svagheter, och bossarna fungerar som pussel med puls. Ibland önskar man mer fart, särskilt i mitten av spelet där samma fiendetyper återkommer. Men när det klickar är det svårt att lägga ifrån sig handkontrollen.",
      },
      {
        type: "quote",
        text: "Beyond är som bäst när det låter dig gå vilse i tio minuter och sedan belönar dig med en utsikt som förklarar hela området.",
      },
      { type: "heading", text: "Vem ska spela?" },
      {
        type: "paragraph",
        text: "Har du saknat Metroid Prime är det här ett tryggt och vackert återseende. Är du ny till serien bör du gilla spel som kräver tålamod och egen kartläggning. Beyond är inget spel för den som vill ha ständig belöning, men det är ett av årets mest sammanhållna Nintendo-äventyr.",
      },
    ],
    related: [
      "nintendo-direct-switch-2-varen-2027",
      "guide-switch-2-tv-och-handhallen",
      "recension-norrsken-indie",
    ],
  },
  {
    slug: "recension-norrsken-indie",
    title: "Recension: Norrsken är ett stillsamt indieäventyr med vass nordisk ton",
    dek: "En liten svensk produktion om ljus, minne och vintervägar. Kort, vackert och mer efterhängset än det först ser ut.",
    category: "Recensioner",
    platforms: ["PC", "Nintendo"],
    author: "Jonas Lind",
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    cover: "frost",
    game: "Norrsken",
    facts: [
      { label: "Utvecklare", value: "Studio Norrsken" },
      { label: "Utgivare", value: "Egen utgivning" },
      { label: "Plattformar", value: "PC, Nintendo Switch 2" },
      { label: "Testad på", value: "PC" },
      { label: "Genre", value: "Äventyr, pussel" },
    ],
    review: {
      score: 8.4,
      verdict:
        "Ett kort och omsorgsfullt äventyr med stark stämning och smarta ljuspussel. Det saknar omspelningsvärde, men lämnar ett tydligt avtryck.",
      plus: [
        "Vacker, sammanhållen bildvärld",
        "Pussel som bygger på ljus i stället för inventarielistor",
        "Ljudbilden bär mycket av berättelsen",
        "Lagom längd för två kvällar",
      ],
      minus: [
        "Begränsat med utmaning för vana pusselspelare",
        "Få anledningar att spela om",
        "Enstaka ledtrådar är onödigt dunkla",
      ],
    },
    body: [
      {
        type: "paragraph",
        text: "Norrsken är ett spel som sänker axlarna. Du går längs en vinterväg, tänder lyktor och följer ett norrsken som både visar vägen och förvränger den. Studio Norrsken, en liten svensk studio, har gjort ett äventyr som litar mer på stämning än på system. Det kunde ha blivit tunt. I stället blir det koncentrerat.",
      },
      { type: "heading", text: "Ljus som spelmekanik" },
      {
        type: "paragraph",
        text: "Pusslen handlar om att rikta, skärma och färga ljus. En bro syns bara i blått sken. En dörr öppnas när två skuggor möts. Det är enkelt att förstå och tillräckligt varierat för att hålla i sex timmar. Spelet förklarar sällan mer än nödvändigt, vilket gör upptäckterna mer personliga.",
      },
      { type: "heading", text: "En berättelse utan brådska" },
      {
        type: "paragraph",
        text: "Historien berättas i korta minnesbilder och i hur landskapet förändras. Det finns ingen stor skurk, bara en person som försöker förstå vad som lämnats kvar efter en vinter. Texten är sparsam och välskriven på svenska, vilket fortfarande är ovanligt nog att lyfta. Rösten i spelet är lågmäld och passar tonen.",
      },
      {
        type: "paragraph",
        text: "Norrsken är inte ett spel för alla. Den som vill ha strid, nivåer eller lång livslängd blir besviken. Men för den som vill ha ett vackert, avslutat äventyr under mellandagarna är det ett av vinterns finaste indiefynd.",
      },
    ],
    related: [
      "steam-winter-sale-tre-indiespel",
      "recension-metroid-prime-4-beyond",
      "guide-switch-2-tv-och-handhallen",
    ],
  },
  {
    slug: "sverige-cs2-em-silver",
    title: "Sverige tar silver i CS2-EM efter en final som vände tre gånger",
    dek: "Det svenska laget föll först i sista kartan, men turneringen visade att den nya generationen kan utmana Europas topp.",
    category: "Esport",
    platforms: ["PC"],
    author: "Leo Berg",
    publishedAt: "2026-12-14",
    readingMinutes: 6,
    hot: true,
    cover: "arena",
    game: "Counter-Strike 2",
    facts: [
      { label: "Turnering", value: "CS2 European Championship 2026" },
      { label: "Svenskt resultat", value: "Silver" },
      { label: "Final", value: "Förlust med 2–3 i kartor" },
      { label: "Disciplin", value: "Counter-Strike 2" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Det svenska CS2-landslaget lämnade EM med silver och med ett nytt självförtroende. Finalen mot det danska stjärnlaget blev en femkartorshistoria där ledningen byttes tre gånger. Sverige vann öppningen, tappade greppet i mitten och tvingade fram en sista karta som avgjordes först i förlängningen.",
      },
      { type: "heading", text: "En ny kärna tar plats" },
      {
        type: "paragraph",
        text: "Det som stack ut var inte bara skyttet, utan kommunikationen. Den yngre kärnan vågade ta timeout tidigt, byta sida i ekonomin och låta andrafiolerna ta avgörande rundor. Efter en höst med ojämna resultat såg laget plötsligt ut som en enhet. Förbundskaptenen beskrev turneringen som ett kvitto på att satsningen på bredd börjar ge effekt.",
      },
      {
        type: "list",
        items: [
          "Sverige gick obesegrade genom gruppspelet",
          "Semifinalen avgjordes på övertid efter en stark upphämtning",
          "Finalen slutade 2–3 efter förlängning på sista kartan",
          "Två svenska spelare tog plats i turneringens all star-femma",
        ],
      },
      { type: "heading", text: "Vad silvret betyder inför 2027" },
      {
        type: "paragraph",
        text: "Silver är inte guld, men det är ett resultat som flyttar förväntningarna. Inför vårens stora internationella fönster kommer Sverige att räknas. Utmaningen blir att hålla nivån när motståndarna har mer data på den nya spelstilen. För svenska fans är det här den mest hoppfulla CS-vintern på flera år.",
      },
      {
        type: "quote",
        text: "Vi förlorade finalen, men vi slutade inte spela vårt spel. Det är den skillnaden vi tar med oss in i nästa säsong.",
      },
    ],
    related: [
      "lec-vintersplit-svenska-lagen",
      "guide-cs2-traning-for-lag",
      "game-awards-2026-vinnare-och-trailers",
    ],
  },
  {
    slug: "lec-vintersplit-svenska-lagen",
    title: "LEC-vintern: så påverkar schemat de svenska lagen och fansen",
    dek: "Vintersplitten startar i januari. Vi går igenom formatet, de svenska intressena och vilka matcher som är värda att ställa klockan för.",
    category: "Esport",
    platforms: ["PC"],
    author: "Leo Berg",
    publishedAt: "2026-12-17",
    readingMinutes: 5,
    cover: "circuit",
    game: "League of Legends",
    facts: [
      { label: "Liga", value: "LEC Winter Split 2027" },
      { label: "Start", value: "Januari 2027" },
      { label: "Svenskt intresse", value: "Spelare, tränare och stor publik" },
      { label: "Sändning", value: "Officiella LEC-kanaler" },
    ],
    body: [
      {
        type: "paragraph",
        text: "LEC går in i vintersplitten med ett format som belönar jämnhet mer än enstaka storspel. För svenska fans är det här säsongen då flera svenska spelare och tränare syns i startfältet, även om inget lag är helsvenskt. Schemat är tätt, och de tidiga matcherna kan avgöra vilka lag som slipper den nervösa jakten i slutet.",
      },
      { type: "heading", text: "Det här ska du hålla koll på" },
      {
        type: "list",
        items: [
          "Öppningsveckan sätter tonen för hela splitten",
          "Svenska spelare finns i både topplag och utmanarlag",
          "Meta-skiften efter förseason kan ändra vilka roller som bär",
          "Helgmatcherna är de mest tillgängliga för svensk publik",
        ],
      },
      { type: "heading", text: "Varför vintern är mer öppen än den ser ut" },
      {
        type: "paragraph",
        text: "Efter Worlds brukar ligan se förutsägbar ut på papperet. I praktiken är vintern ofta då nya roller tar plats och lag som vilat stjärnor under hösten plötsligt ser farliga ut. För svenska tittare är rådet enkelt: följ de första tre veckorna noga. Det är då det syns vilka lag som faktiskt har en plan, och vilka som bara rider på fjolårets namn.",
      },
      {
        type: "paragraph",
        text: "IRLGamers Spelnyheter kommer att sammanfatta de viktigaste svenska prestationerna varje vecka under splitten, med fokus på matcher som går att se utan att vända på dygnet.",
      },
    ],
    related: [
      "sverige-cs2-em-silver",
      "valorant-champions-nya-metan",
      "guide-cs2-traning-for-lag",
    ],
  },
  {
    slug: "valorant-champions-nya-metan",
    title: "Valorant efter Champions: den nya metan gynnar tålamod mer än tempo",
    dek: "Efter årets största Valorant-turnering har kartkontroll och ekonomi blivit viktigare än rena aim-dueller. Så läser lagen det nya läget.",
    category: "Esport",
    platforms: ["PC"],
    author: "Sara Qvist",
    publishedAt: "2026-12-06",
    readingMinutes: 6,
    cover: "steel",
    game: "Valorant",
    facts: [
      { label: "Spel", value: "Valorant" },
      { label: "Utgångspunkt", value: "Champions 2026" },
      { label: "Trend", value: "Långsammare rundor, mer utility" },
      { label: "Nästa fönster", value: "Vårsäsongen 2027" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Champions 2026 avgjordes inte av vem som vann flest öppningsdueller. Det avgjordes av vilka lag som orkade spela långsamma rundor utan att tappa disciplinen. Efter turneringen har flera analytiker pekat på samma sak: metan har blivit mer tålmodig, och lagen som bara jagar tempo straffas hårdare än för ett år sedan.",
      },
      { type: "heading", text: "Utility före highlight" },
      {
        type: "paragraph",
        text: "De lag som gick långt använde rök, blixt och spaning för att ta yta i små steg. Det låter självklart, men skillnaden mot tidigare säsonger är hur sällan de tvingade fram en duell de inte redan förberett. För tittaren betyder det färre kaotiska retakes och fler rundor där kartkontrollen syns först i efterhand.",
      },
      {
        type: "list",
        items: [
          "Ekonomin straffar tidiga, dyra köp hårdare",
          "Kontrollagenter får mer utrymme i standarduppställningar",
          "Kartor med trånga ingångar gynnar förberedda executes",
          "Individuella clutch-rundor avgör fortfarande, men mer sällan",
        ],
      },
      { type: "heading", text: "Vad svenska lag kan ta med sig" },
      {
        type: "paragraph",
        text: "Svenska Valorant-lag har ofta varit starka i aggressiva öppningar. Den nya metan kräver att den styrkan kombineras med bättre default-rundor. Tränare vi pratat med inför vintern säger samma sak: det räcker inte att vinna pistolen. Man måste veta vad man gör i runda fyra, när ekonomin är som skörast.",
      },
      {
        type: "paragraph",
        text: "Vårsäsongen blir det första riktiga testet. Om Riot lämnar ekonomin orörd kommer tålamod att fortsätta vinna. Om nästa patch öppnar för snabbare executes kan bilden ändras snabbt. Tills dess är Champions facit.",
      },
    ],
    related: [
      "sverige-cs2-em-silver",
      "lec-vintersplit-svenska-lagen",
      "guide-cs2-traning-for-lag",
    ],
  },
  {
    slug: "guide-cs2-traning-for-lag",
    title: "Guide: så bygger ni ett CS2-träningspass som faktiskt ger resultat",
    dek: "Ett bra lagpass handlar mer om struktur än om antal timmar. Här är en modell som fungerar för både kamratgäng och ambitiösa lag.",
    category: "Guider",
    platforms: ["PC"],
    author: "Leo Berg",
    publishedAt: "2026-12-11",
    readingMinutes: 7,
    cover: "arena",
    game: "Counter-Strike 2",
    facts: [
      { label: "Nivå", value: "Nybörjare till medel" },
      { label: "Tidsåtgång", value: "90 minuter per pass" },
      { label: "Kräver", value: "Fem spelare och en tydlig ledare" },
      { label: "Fokus", value: "Kommunikation, ekonomi och defaults" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Många lag tränar genom att bara köra matcher. Det ger vana, men sällan utveckling. Ett bättre pass har tre delar: uppvärmning, ett avgränsat tema och en kort genomgång. Nittio minuter räcker om alla vet varför ni är där. Längre pass utan plan gör er bara trötta.",
      },
      { type: "heading", text: "Passets tre delar" },
      {
        type: "list",
        items: [
          "15 minuter: individuell uppvärmning och två korta retake-rundor",
          "50 minuter: ett tema, till exempel default på en karta eller eco-rundor",
          "15 minuter: spela temat i en riktig match utan att byta plan",
          "10 minuter: genomgång med en sak att behålla och en sak att ändra",
        ],
      },
      { type: "heading", text: "Välj ett tema, inte fem" },
      {
        type: "paragraph",
        text: "Det vanligaste misstaget är att försöka fixa allt samma kväll. Välj ett tema innan ni startar. Exempel: hur ni tar mitt på en karta, hur ni spelar efter förlorad pistol, eller hur ni kastar utility i en execute. När temat är smalt blir det lättare att se om ni faktiskt blev bättre.",
      },
      { type: "heading", text: "Kommunikation som går att träna" },
      {
        type: "paragraph",
        text: "Bestäm tre callouts ni ska använda konsekvent under passet. Inte tjugo. När alla säger samma sak om samma yta blir resten av kommunikationen lugnare. Spela in en match i veckan och lyssna bara på de första tio sekunderna av varje runda. Där syns det om laget har en plan eller bara reagerar.",
      },
      {
        type: "quote",
        text: "Ett lag som tränar en sak ordentligt slår ofta ett lag som tränar fem saker halvdant.",
      },
      {
        type: "paragraph",
        text: "Avsluta varje vecka med en vanlig match utan tema. Då ser ni om träningen sitter när det gäller. Om samma misstag återkommer är det nästa veckas tema. Enkelt, tråkigt och effektivt.",
      },
    ],
    related: [
      "sverige-cs2-em-silver",
      "valorant-champions-nya-metan",
      "guide-kom-igang-med-pc-game-pass",
    ],
  },
  {
    slug: "guide-switch-2-tv-och-handhallen",
    title: "Guide: bästa inställningarna för Switch 2 på TV och i handhållet läge",
    dek: "Switch 2 kan se väldigt olika ut beroende på skärm, ljus och strömläge. Med några enkla val blir både bild och batteri bättre.",
    category: "Guider",
    platforms: ["Nintendo"],
    author: "Alva Nyström",
    publishedAt: "2026-12-15",
    readingMinutes: 6,
    cover: "ember",
    game: "Nintendo Switch 2",
    facts: [
      { label: "Plattform", value: "Nintendo Switch 2" },
      { label: "Nivå", value: "Alla" },
      { label: "Tidsåtgång", value: "15 minuter" },
      { label: "Fokus", value: "Bild, ljud och batteri" },
    ],
    body: [
      {
        type: "paragraph",
        text: "Switch 2 är byggd för att flyttas mellan TV och händerna, men standardinställningarna är en kompromiss. Med några minuters justering får du skarpare bild i dockan, behagligare ljusstyrka i soffan och längre batteritid på resan. Börja med att uppdatera systemet, annars saknas flera av de nyare bildvalen.",
      },
      { type: "heading", text: "På TV" },
      {
        type: "list",
        items: [
          "Aktivera matchande bildfrekvens om TV:n stöder det",
          "Stäng av onödig bildbehandling i TV:ns spelläge",
          "Välj prestandaläge i spel som erbjuder både grafik och fart",
          "Kalibrera HDR en gång, inte varje kväll",
        ],
      },
      {
        type: "paragraph",
        text: "Många TV-apparater lägger på rörelseutjämning som gör spel suddiga. Spelläget tar bort den fördröjningen. Om bilden känns mörk är det bättre att höja TV:ns ljusstyrka än att pressa konsolens HDR till max. Då behåller du detaljer i både skuggor och högdagrar.",
      },
      { type: "heading", text: "Handhållen och batteri" },
      {
        type: "paragraph",
        text: "I handhållet läge är ljusstyrkan den största batteritjuven. Sänk den ett steg under vad som känns nödvändigt, särskilt inomhus. Stäng av vibration i spel där den inte tillför något, och använd flygplansläge när du spelar offline. En kort laddpaus under en filmkväll räcker ofta längre än att jaga sista procenten.",
      },
      { type: "heading", text: "Ljud och kontroller" },
      {
        type: "paragraph",
        text: "De inbyggda högtalarna duger, men ett enkelt headset gör dialogen tydligare i tåg och vardagsrum. Kontrollera också dödzoner om du spelar sikteskrävande spel. En liten justering kan göra stor skillnad, särskilt om styrspakarna känns nervösa efter många timmar.",
      },
    ],
    related: [
      "nintendo-direct-switch-2-varen-2027",
      "recension-metroid-prime-4-beyond",
      "guide-basta-installningarna-konsol-tv",
    ],
  },
  {
    slug: "guide-basta-installningarna-konsol-tv",
    title: "Guide: så ställer du in PS5 och Xbox för skarp bild utan inputlag",
    dek: "Rätt TV-läge, rätt konsolläge och några dolda menyer gör mer för spelupplevelsen än de flesta grafikpaket.",
    category: "Guider",
    platforms: ["PlayStation", "Xbox"],
    author: "Erik Holm",
    publishedAt: "2026-12-09",
    readingMinutes: 6,
    cover: "steel",
    game: "PlayStation 5 och Xbox",
    facts: [
      { label: "Plattformar", value: "PlayStation 5, Xbox Series X/S" },
      { label: "Nivå", value: "Alla" },
      { label: "Tidsåtgång", value: "20 minuter" },
      { label: "Fokus", value: "Bild, HDR och fördröjning" },
    ],
    body: [
      {
        type: "paragraph",
        text: "En modern konsol kan leverera fantastisk bild och ändå kännas trög om TV:n behandlar signalen som en film. Den här guiden tar dig igenom de inställningar som ger mest effekt på både PlayStation 5 och Xbox Series. Målet är enkelt: skarp bild, rätt färger och så lite fördröjning som möjligt.",
      },
      { type: "heading", text: "Börja i TV:n, inte i konsolen" },
      {
        type: "list",
        items: [
          "Aktivera TV:ns spelläge på den HDMI-ingång konsolen sitter i",
          "Stäng av rörelseutjämning, brusreducering och dynamisk kontrast",
          "Använd HDMI-porten som är märkt för 4K och 120 Hz om den finns",
          "Sätt TV:n i ett neutralt bildläge innan du rör HDR",
        ],
      },
      { type: "heading", text: "Konsolens egna val" },
      {
        type: "paragraph",
        text: "På PS5: kör bildkalibreringen för HDR och välj automatiskt videoläge. På Xbox: aktivera 4K, HDR och variabel bildfrekvens om TV:n stöder det. I båda fallen är det bättre att låta spelet välja prestandaläge om du spelar tävlingsinriktat. Grafikläget är fint i berättelsedrivna spel, men extra bildrutor gör mer för känslan i action.",
      },
      { type: "heading", text: "Ljud som inte släpar efter" },
      {
        type: "paragraph",
        text: "Om du kör ljud via soundbar, kontrollera att läppsynk inte lägger på extra fördröjning. Spelläge i ljudsystemet är lika viktigt som i TV:n. Headset direkt i handkontrollen är fortfarande det enklaste sättet att få både tydlig dialog och låg latens under sena kvällar.",
      },
      {
        type: "paragraph",
        text: "När allt sitter ska du inte behöva tänka på menyerna igen. Spara inställningarna, testa ett snabbt spel i tio minuter och justera bara om något känns fel. Bra bild ska försvinna in i spelet.",
      },
    ],
    related: [
      "playstation-systemuppdatering-december",
      "guide-switch-2-tv-och-handhallen",
      "recension-grand-theft-auto-vi",
    ],
  },
  {
    slug: "guide-kom-igang-med-pc-game-pass",
    title: "Guide: kom igång med PC Game Pass utan att fylla disken i onödan",
    dek: "Game Pass på PC är generöst men lätt att drunkna i. Så installerar, sorterar och spelar du smart från första kvällen.",
    category: "Guider",
    platforms: ["PC", "Xbox"],
    author: "Erik Holm",
    publishedAt: "2026-12-21",
    readingMinutes: 5,
    cover: "moss",
    game: "PC Game Pass",
    facts: [
      { label: "Tjänst", value: "PC Game Pass" },
      { label: "Nivå", value: "Nybörjare" },
      { label: "Tidsåtgång", value: "30 minuter" },
      { label: "Fokus", value: "Installation, lagring och urval" },
    ],
    body: [
      {
        type: "paragraph",
        text: "PC Game Pass ger tillgång till ett stort bibliotek, men det betyder inte att allt ska installeras samma kväll. Den här guiden hjälper dig att komma igång utan att disken tar slut och utan att du tappar bort de spel du faktiskt vill spela. Börja med appen, kontot och en ärlig titt på hur mycket ledigt utrymme du har.",
      },
      { type: "heading", text: "Första kvällen" },
      {
        type: "list",
        items: [
          "Installera Xbox-appen och logga in med samma konto som prenumerationen",
          "Välj en installationsmapp på den snabbaste disken",
          "Installera ett spel du redan vet att du vill testa",
          "Lägg tre till fem titlar på en egen lista i stället för att scrolla planlöst",
        ],
      },
      { type: "heading", text: "Lagring är den dolda kostnaden" },
      {
        type: "paragraph",
        text: "Många Game Pass-spel tar 50 till 150 gigabyte. Om disken är liten, installera ett stort spel och två mindre. Avinstallera det du inte rört på två veckor. Sparfilerna ligger oftast kvar i molnet, så du förlorar sällan framsteg. Det är bättre att ha tre spel redo än tjugo som aldrig startas.",
      },
      { type: "heading", text: "Så hittar du rätt spel" },
      {
        type: "paragraph",
        text: "Börja med dag ett-släpp och redaktionella listor, inte med hela katalogen. Filtrera på genre och speltid. Ett kort indieäventyr är ofta ett bättre första Game Pass-val än en storproduktion som kräver fyrtio timmar. Och kolla alltid om spelet också finns på Steam eller annan butik om du vill äga det efter att det lämnat tjänsten.",
      },
      {
        type: "paragraph",
        text: "När vanan sitter blir Game Pass ett sätt att prova, inte en hög av ostartade ikoner. Det är då tjänsten är som bäst.",
      },
    ],
    related: [
      "xbox-game-pass-varen-2027",
      "steam-winter-sale-tre-indiespel",
      "guide-cs2-traning-for-lag",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getFeaturedArticle(): Article {
  return ARTICLES.find((article) => article.featured) ?? ARTICLES[0];
}

export function getLatestArticles(limit = 6): Article[] {
  return [...ARTICLES]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function getHotArticles(limit = 5): Article[] {
  return ARTICLES.filter((article) => article.hot).slice(0, limit);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.related
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item));
}

export function searchArticles(
  query: string,
  category: Category | "Alla",
  platform: Platform | "Alla",
): Article[] {
  const needle = query.trim().toLocaleLowerCase("sv-SE");

  return ARTICLES.filter((article) => {
    if (category !== "Alla" && article.category !== category) return false;
    if (platform !== "Alla" && !article.platforms.includes(platform)) return false;
    if (!needle) return true;

    const haystack = [
      article.title,
      article.dek,
      article.author,
      article.category,
      article.game ?? "",
      ...article.platforms,
      ...article.body.flatMap((block) => {
        if (block.type === "list") return block.items;
        return [block.text];
      }),
    ]
      .join(" ")
      .toLocaleLowerCase("sv-SE");

    return haystack.includes(needle);
  }).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
