# Learning Curve Approach: verktygen på boost.mickla.se

Arbetsbeskrivning för den som utvecklar verktygen vidare, människa eller Claude.

## Sammanhang

- Verktygen stödjer The Learning Curve Approach (Sense, See, Shift) i projektet Smart Built Boost (Smart Built Environment).
- Upphov: Dan Engström, Engströms Mickla AB. Dan äger allt innehåll; Claude föreslår, Dan beslutar.
- Tjänsten heter **Dialogverktyg — Learning Curve Approach** (Dans namnval, även i rubriker; det långa tankstrecket i namnet är ett uttryckligt undantag från regeln om tankstreck). Modulerna heter Sense, See och Shift.
- **See** (självskattning av mottagningsförmåga och agency, tidigare kallad Dialogverktyget) ligger i `see/`.
- Micklas logotyp (`img/mickla.png`, ormen) visas diskret i sidfoten på alla sidor. I PDF-rapporterna står den längst upp till höger på varje sida (Dans beslut 2026-12-21, v0.21), och sidfoten har två rader: verktyg, modul och version på den första, upphovsraden på den andra.
- Landningssidan ligger i roten och länkar till modulerna. Byggordning: See (klar), landningssida (klar), Sense (publicerad), Shift (version 0.1), slutsida (version 0.1).
- Modulerna ska kunna köras i valfri ordning och var för sig, och ge en egen rapport. Körs alla tre i rätt ordning ger slutsidan en samlad analys med slutrekommendationer.

## Fasta principer

- Allt på svenska. Inga tankstreck (varken — eller – som skiljetecken) i texter som skrivs nya.
- Ingen data lämnar besökarens webbläsare: ingen server, ingen statistik, inga cookies, inga externa typsnitt eller CDN. Bibliotek läggs i `vendor/`.
- Statisk sida på GitHub Pages (arkivet EngstromsMickla/boost i organisationen EngstromsMickla, gren `main`, domänen boost.mickla.se via filen `CNAME`). Alla repon för mickla.se ligger i organisationen, aldrig på personliga konton.
- Allt innehåll ligger i en innehållsfil (`js/content.js`), inte i koden, så att Dan kan redigera texter själv.
- Upphovsrad (sedan prototyp v0.16, 2026-11-17, när Smart Built Boost startade): "© Engströms Mickla AB 2026. Utvecklat i samverkan med Smart Built Environment, delfinansierat av Formas."
- Verktygen är dialogverktyg, inte mätinstrument. Inga psykometriska anspråk.
- Publicera aldrig till `main` utan att Dan har sagt "publicera". Förslag läggs i en egen gren.
- Versionsnummer (`version` i varje innehållsfil) räknas upp vid varje publicering och syns i sidfoten och i rapporterna. Sedan 2026-10-10 heter alla moduler och hela verktyget "prototyp v0.1" (första testrundan med användare). "prototyp v0.2" publicerades 2026-10-24 efter granskningen av regler och källor (stegprincipen, skalstegsprincipen, förmågepåståenden i See). "prototyp v0.3" lade till sidan Spårbarhet. "prototyp v0.4" (2026-10-24): See granskad mot forskningen, egna källor per förmåga, 42 texter ändrade. "prototyp v0.5" (2026-10-29): ny grafisk profil och ny introduktionsfilm. "prototyp v0.6" (publicerad 2026-10-31): spelet Förmågefällan i Shift och introduktion till varje skede. "prototyp v0.7" (publicerad 2026-10-31): vägvisare, i-symbol med popup, underlag med källetikett och självförklarande diagram i Förmågefällan. "prototyp v0.8" (2026-10-31): ny introduktionsfilm med Förmågefällan och gränssnittet från v0.7. "prototyp v0.9" (publicerad 2026-11-15): spelet Svansen. "prototyp v0.10" (publicerad 2026-11-15): länk till Svansen på startsidan. "prototyp v0.11" (publicerad 2026-11-15): luft under spelrutan. "prototyp v0.12" (publicerad 2026-11-15): Svansens slutskärm leder till Sense. "prototyp v0.13" (publicerad 2026-11-15): Svansens slutskärm leder till startsidan, eller tillbaka till mickla.se/smart-built-boost med `?fran=sbb`. "prototyp v0.14" (publicerad 2026-11-16): Svansen med idéer som försvinner och en profil på slutskärmen. "prototyp v0.15" (publicerad 2026-11-16): "hela kroppen" i stället för "svansen" i ingressen och på startsidan. "prototyp v0.16" (2026-11-17): upphovsraden om Smart Built Environment och Formas, eftersom projektet har startat. v0.17 till v0.19 (2026-12-08): litteraturgranskning, Kontrollera metoden, Förmågefällan som egen sida. "prototyp v0.20" (gren `tid-och-varde-v0.20`): skyddad tid och första tecknet på värde i Shift. "prototyp v0.21" (publicerad 2026-12-21): tillämpningen Pröva ett förvärv, ormen uppe till höger i PDF-rapporterna.
- Kommunikation om forskningsgrunden (Dans beslut 2026-10-24): skriv att verktygen är forskningsbaserade, aldrig att allt eller varje del kommer från forskningen. Där forskningen inte matchar exakt är rekommendationerna omdömen som är utformade och avvägda utifrån forskningen.

## Grundperspektiv: absorptionsförmåga, inte implementering

LCA v2 bygger på Mats Freds forskning (Fred & Mukhtar-Landgren 2022): när externt finansierade projekt möter ordinarie verksamhet är problemet sällan resultaten, utan att mottagaren saknar förmåga, mandat och vilja att absorbera dem. Kunskap överförs inte från A till B; den översätts, tolkas, anpassas och integreras. Därför bedöms mottagaren, inte projektet.

- **Sense** beskriver *vad* som ska tas emot: framtidskollisioner och scenario.
- **See** bedömer *förmågan att ta emot det*: förmåga, mandat och vilja.
- **Shift** riktar små tester mot den svagaste axeln i See och bygger momentum.
- **Slutrapporten** svarar på vad som behöver hända i den mottagande organisationen.
- Rohrbeck & Kum (2018) ger stöd för kedjan: *perceiving* och *prospecting* (Sense), *probing* (Shift). Framtidsberedskap är ett relativt mått: behov (Sense) mot förmåga (See). Den räknas fram i slutrapporten och skattas inte separat.

## Beslut om modulerna (2026-10-10)

### Sense (Collision Compass, generaliserad)
- Skrivs om för en verksamhet i allmänhet, inte en fastighet. Strukturen med övningarna behålls.
- Nytt skede 0, *Välj fokus*: en krysslista med vanliga utmaningar, grundad i litteratur och branschagendor. Valen styr vilka områden som föreslås i skede 1.
- Skede 1 och 2 (signaler och trender; påverkan mot sannolikhet) behålls.
- Skede 3 (påverkansmatrisen, Vester/MICMAC) förenklas: verktyget föreslår fem trender utifrån skede 2 (högst påverkan och osäkerhet), gruppen kan byta. Därefter en fråga i taget ("Om A tar fart, hur mycket driver det B?", 0 till 3), 20 frågor. Verktyget räknar aktiv och passiv summa, ritar fyra fält (drivande, kritiska, påverkade, buffrande) och skriver en regelstyrd förklaring. Inget AI-stöd.
- Övningarna om värden (5 till 7) skrivs om till verksamhetens värden.
- Sista skedet är **Collision Map**: 1 till 3 prioriterade kollisioner, var och en med *tryck*, *tempo* (mot beslutshorisonten), *synlighet* (hur mycket den redan uppmärksammas) och *utmanat antagande* (Dewar, assumption-based planning). Elasticitet tas bort, eftersom inre förmåga bedöms i See.
- Hela processen ingår. Används i grupp med Dan som facilitator, gärna i Teams med delad skärm.
- Version 0.1 byggd i `sense/` (2026-10-10). Skede 2 sorterar trender i kritiska osäkerheter och förutbestämda element (Wack; Burt & Wright 2006). Skede 4: verktyget föreslår två axlar (mest drivande osäkra trender), gruppen väljer och motiverar vid byte; varningar för säker trend och för beroende axlar (svar 3 i matrisen). Fyra scenarier i ett 2×2-kors. Skede 5 bygger på affärsmodellens byggstenar med ett bärande antagande per del (Dewar). Skede 6 och 7 i förlagan är sammanslagna till vindtunneln (van der Heijden). Scenariot till See föreslås som det där kollisionerna är störst.
- Individuellt förarbete finns som alternativ (grupparbete är huvudspåret): deltagare gör skede 0 och 1 själva och sparar en fil; facilitatorn läser in filerna i skede 1, trender läggs till och dubbletter hoppas över. Deltagarnas fokusval slås inte ihop.
- Rapporten börjar, som i See, med en sammanfattning: fokusfråga, axlar, förutbestämda element, de fyra framtiderna och vad de betyder för verksamhetens värden, sårbarheter och styrkor, samt de viktigaste slutsatserna (kollisionerna och robusta åtgärder). Texterna ligger i `rapport.sammanfattning` i `sense/content.js`.
- Begrepp (Dans beslut): skede 5 heter *Det som bär verksamheten*; affärsmodellens byggstenar kallas **bärande delar**, var och en med ett **bärande antagande** (Dewar: load-bearing assumptions). Ordet "värden" används inte, eftersom det förväxlas med värderingar eller pengar. I vindtunneln bedöms *verksamhetens ställning* (försämras, står sig, förbättras).
- "Lärande och förnyelse" är struken ur skede 5 eftersom det är en förmåga som bedöms i See. Tio bärande delar.
- Version 0.2 (gren `sense-v0.2`): tre exempel per område (ett läggs in, fler hämtas som förslag), förklaring av siffrorna under diagrammen, och under Nästa visas vad som saknas för att gå vidare.
- Senare versioner: femtrendsvariant med max och min som tillval.

### See
- Ligger i `see/`. Tolv förmågor (elva blev tolv när agency lades till).
- Målgrupp (Dans beslut 2026-10-24): primärt samhällsbyggnad. Åtgärdstexterna får tala om projekt, beställare och bransch. Senare vidareutvecklas See för andra projektbaserade verksamheter.
- Den separata självskattningen av framtidsberedskap från v1.0 utgår.

### Shift (process, inte frågebatteri)
- Tre steg: *riktning* (Learning Direction Canvas), *första test* (testkort), *återkoppling* (lärkort). Körningen sparas och öppnas igen vid varje cykel.
- Testtyp föreslås från svagaste axeln i See (COM-B): svag förmåga ger tester som bygger kunskap, svagt mandat tester som ändrar förutsättningar och tillåtelse, svag vilja tester som gör nyttan synlig.
- Testkortet: koppling till lärandefrågan, om-då-hypotes med när och var (Gollwitzer & Sheeran 2006), förutsägelse före testet, få och enkla mått för förbättring, inte redovisning (Solberg m.fl. 1997; Reed & Card 2016).
- Lärkortet: vad hände, jämfört med förutsägelsen, beslut (fortsätt, justera, skala, avbryt) och obligatoriskt *nästa lilla test* (Weick 1984; Amabile & Kramer 2011).
- Tid: första testet startas inom en vecka (IHI). Lärperiod om fyra veckor med 2 till 3 cykler om 1 till 2 veckor, avslutas med gemensam återkoppling där Learning Direction Canvas uppdateras.
- Grund för korten: test card och learning card (Bland & Osterwalder 2019), Trim Tab Canvas.

### Shift, version 0.1 (byggd 2026-10-10)
- Namn (Dans beslut att byta från strategyzers test card och learning card): **trimförsök** (planen) och **kursavläsning** (uppföljningen), i linje med trimroder-bilden.
- Filen hålls av en kontaktperson, eller av facilitatorn om gruppen har gemensamma avstämningar.
- Ett försök per lärandefråga från start, högst tre lärandefrågor.
- Efter varje försök skattas den axel som försöket riktades mot igen. Med underlag från See sker det med ett påstående per axel på samma instämmandeskala som i See (`avlasning.rorelsePastaende`, `instamSkala`); utan See med gruppens egen skala från underlaget. Rapporten skiljer på att alla, några eller inga lärandefrågor har rört sig uppåt. Det ger rörelsen i mottagningsförmågan till slutrapporten.
- Perspektiv i kursavläsningen, grundade i litteraturen om lärandekurvor: effekt i vardagen (tid, kvalitet, energi, trivsel, intäkter, från Trim Tab Canvas), **lärdomens väg** (stannar hos oss, delad med kollegor, införd i rutin eller beslut; Zollo & Winter 2002: erfarenhet, artikulering, kodifiering), förutsägelse mot utfall, beslut och nästa lilla försök. Organisationer med samma erfarenhet lär i olika takt beroende på reflektion och delning (Pisano, Bohmer & Edmondson 2001; Edmondson m.fl. 2001). "Lärande" läggs därför inte till som ett sjätte effektvärde.
- Översikten visar försöken som kedjor per lärandefråga, **er lärandekurva** (kumulativt antal lärdomar, delade och införda) och rörelsen per axel.
- Steg: underlag (sparfil från See, eller två korta frågor om See och Sense saknas), Learning Direction Canvas (tryck och beredskap förifyllda, förslag på lärandefrågor ur kollision × förmåga × svagaste axel), kommunikationsram och stöd (inklusive vilket hinder ledningen tar bort; Edmondson 1999), första trimförsöket per fråga, översikt, kursavläsning, lärperiodens slut (pröva frågorna: behåll, justera, byt; Argyris & Schön 1978).

### Förmågefällan, spel i Shift (version 0.6, Dans beslut 2026-10-31)
- Frivilligt steg 0 i Shift (`spel`, efter underlaget och före Learning Direction Canvas), en blandning av spel och simulering. Knappen Nästa heter Hoppa över spelet tills spelet har startats. Kan spelas senare från översikten. När Shift öppnas igen för nästa cykel hoppar man över det.
- Grund: Repenning & Sterman 2001; 2002 (jobba hårdare eller smartare, förmågan syns sent, sämre före bättre), Sterman 1989 (simulator för ledare), vid sidan av efter Augsdorfer 2005, Mainemelis 2010 och Criscuolo, Salter & Ter Wal 2014, eftersamtal efter Crookall 2010 och Sitzmann 2011.
- Åtta veckor (Dans beslut, i stället för tolv). Samma händelser för alla utom vecka 6, som beror på axeln. Spelas med företagets svagaste axel (Dans beslut), föreslagen ur See eller underlaget; gruppen kan byta. Axeln styr villkoren och vilka handlingskort som finns.
- Beslut per vecka: förbättringstid (0, 4, 8, 12 timmar), genvägar, **vid sidan av** och högst ett kort. Ingen övertid (Dans beslut: många företag har inte övertid men desto fler skunk works). Vid sidan av förklaras "på engelska ofta kallat skunk works" (Dans beslut).
- Modellen ligger i `shift/spel.js` (rena funktioner, konstanterna i `M`), texter, händelser och kort i `C.spel` i `shift/content.js`. Talen visas aldrig; leveransen och energin i ord, förmågan med två veckors fördröjning och i förhållande till startläget. Efter vecka 8 kurvor utan tal mot två referensvägar (leverans först, skyddad tid), mönster, hypotes och eftersamtal.
- Hypotesen förs in i ramen (vilket hinder ledningen tar bort) och det första trimförsöket bara när gruppen trycker på knappen. Resultatet kommer med i rapporten, PDF:en, sparfilen (`data.spel`, `lamnar.spel`) och slutsidans analys.
- Regler SHI-8 till SHI-11 i Spårbarhet. Ändras modellen ska reglerna ändras i samma omgång.

## Skyddad tid och första tecknet på värde (prototyp v0.20, Dans beslut 2026-12-08)
- Villkor innan försöken börjar (steget Kommunikationsram och stöd): ledningen bestämmer skyddade timmar i veckan (2, 4, 8, 12; `ram.tid`) och vad som händer när leveransen släpar (står kvar, flyttas till veckan efter, tas tillbaka; `ram.slapar`). Båda krävs för Nästa (`tidKlar`). Spelets snitt föreslås om Förmågefällan är spelad; "tas tillbaka" ger varning och ett förslag i rapporten. Regel SHI-12.
- Learning Direction Canvas: varje lärandefråga får det första tecknet på värde (`q.varde`) och när det rimligen kan synas (`q.vardeTid`: lärperioden, tre månader, sex månader, senare); båda krävs (`vardeKlar`). Senare än lärperioden ger en not om sämre före bättre. Kursavläsningen bedömer om tecknet har synts (`av.varde`: nej, antydningar, ja). Regel SHI-13.
- Sparfilen: `lamnar.skyddadTid {timmar, narSlapar}` och per fråga i `lamnar.riktning` `varde`, `vardeTid`, `vardeSynts`. Slutsidan läser dem inte än.
- Ej gjort (Dans beslut): inbyggd uppföljning efter tre och sex månader och en förberedd svacka väntar tills projektet Boost är klart.

## Förmågefällan som egen sida (prototyp v0.19, Dans beslut 2026-12-08)
- `formagefallan/` gör spelet tillgängligt för alla, utan Shift: man väljer själv svagaste axel (förmåga, mandat, vilja) och trycket utifrån (måttligt eller högt, samma `hogtTryck` som i Shift) och kan spela så många rundor man vill. Avslutade rundor sparas i webbläsaren (`lca.formagefallan.v1`) och listas under Era rundor med mönster, hypotes och diagram, så att de kan jämföras. Hypotesen kan kopieras, och sidan länkar till Shift för att pröva den.
- Samma modell (`shift/spel.js`) och samma texter (`C.spel` i `shift/content.js`); sidans egna texter i `formagefallan/content.js` (`window.FFC`). Veckovyn och diagrammen är kopierade från `shift/app.js`; ändras de i Shift ska de ändras i `formagefallan/app.js` i samma omgång.
- Länkas från startsidan (ett andra kort under Svansen; `spel` i `js/content.js` är nu en lista) och från spelets startvy i Shift (`C.spel.egenSida`). Tas inte in i Leda i AI-takt (Dans beslut).

## Svansen, kampanjspel (version 0.6, publicerad 2026-11-16)
- Egen sida `svansen/` (Dans beslut: en sida på boost.mickla.se, inte en egen underdomän). Ett kort, lekfullt spel som lockar till verktygen. Dans prioritet: kul och fyndigt först, argument sedan. Skiljer sig från Förmågefällan, som är simulering i Shift.
- Kärnan (Dans val av tre idéer): svansen är organisationen. Huvudet lär sig av blå idéer, kunskapen vandrar som en puls genom kroppen. Leder som kan mer följer huvudets väg tätt; leder som inte kan svänger vida och slits loss mot röda pelare. Förkunskap gör mottagandet snabbare (Cohen & Levinthal 1990), nya leder börjar på noll. Avslöjandet på slutskärmen: huvudets och kroppens kurvor, ett mönster texten "Har er organisation en utmaning? The Learning Curve Approach är gjord för er. Pröva här!" och en knapp till startsidan (Dans beslut, v0.4). Räkna upp `?v=` på skripten i `svansen/index.html` när spelet ändras, så att webbläsare inte visar gamla texter.
- Ordval (Dans beslut, v0.15): spelet heter Svansen, men texterna som förklarar det säger att hela kroppen ska hänga med, så att medarbetarna inte kallas svansen. Repliken "Svansen hänger med!" står kvar, eftersom svansen där är kroppens slut.
- 60 sekunder (Dans beslut). Svårighet i v0.2 (Dans beslut: för lätt och för snabbt lärande i v0.1): åtta pelare varav tre rörliga, mat nära pelarna, sex kunnandenivåer, långsam puls.
- Kroppens kunnande är snittet över alla delar kroppen har haft; tappade delar räknas som delar som inte tog emot något (Dans beslut v0.3). Spridningstakten räknas på de leder pulsen nådde.
- Modellen och konstanterna i `M` i `svansen/app.js`, alla texter per språk i `svansen/content.js` (`sprak.sv`). Svenska nu, förberett för fler språk (Dans beslut): ett nytt block under `sprak` räcker, språkväljaren visas när det finns fler än ett. Lagring: `lca.svansen.senast`, `lca.svansen.ljud`, `lca.svansen.sprak`. Ljudet syntetiseras i webbläsaren.
- Länk från startsidan (Dans beslut, v0.10): ett kort under introduktionsfilmen (`spel` i `js/content.js`, `spelHTML` i `js/app.js`).
- `?fran=<id>` (Dans beslut, v0.5): besökare från en annan sida får en knapp tillbaka dit i stället för till startsidan (`fran` i `svansen/content.js`). `sbb` = www.mickla.se/smart-built-boost, som länkar till spelet både i sidhuvudet och längre ner.
- Idéer (Dans beslut, Svansen v0.6): sju per runda på slumpade tider (mellan 2 och 52 sekunder), lever 6 till 8 sekunder, högst två samtidigt, läggs inom räckhåll (25 till 60 enheter från huvudet). De bleknar och pulserar snabbare när tiden rinner ut. Antalet är fast så att slumpen inte avgör hur många chanser man får. Slutskärmen visar idéer som "x av 7".
- Profil på slutskärmen (Dans beslut, Svansen v0.6), före mönstertexten: en triangel med axlarna Växa (längd från start 7 mot `M.profil.refLangd` 12), Lära (fångade/erbjudna idéer × kvoten kropp/huvud) och Behålla (1 − tappade/(leder + tappade)), alla 0 till 1. Spretighet (högsta minus lägsta) under `M.profil.spretighet` 0,35 ger Balans, med tillägg om medelvärdet är under `M.profil.liten` 0,4; annars den högsta axelns profil (vid exakt lika vinner den som kommer först: Växa, Lära, Behålla). Ingen särskild regel för oavgjort (Dans beslut). Texterna är Dans, i `slut.profil` i `svansen/content.js`: varje profil är strategins självbild och mönstertexten under visar priset. Värdena kalibrerades i en testbana med Dans egna rundor; fler spelare behövs innan de låses.
- Ej beslutat: en delbar bild av kurvan; en rad som kopplar profilen till See (samma sorts figur för förmåga, mandat och vilja).

## Vägledning och vägvisning (version 0.7, Dans beslut 2026-10-31)
- Princip: tre nivåer på varje skärm. **Huvudvägen** (rubrik, uppgift och Nästa) har mest tyngd. **Underlaget** (det som kommer från tidigare moduler eller spelet) ligger i ett lågmält band (`underlag-band`) med källetikett (`LCA.kalla`: Från Sense, Från See, Från spelet, Ert underlag). **Vägledningen** ligger bakom i-symbolen vid rubriken. Allt för att det ska vara lätt att se vad nästa steg är.
- **i-symbolen** (`LCA.withIntro` i `js/lca.js`): en popup vid stegets första rubrik med Om steget (vad gör vi, varför, hur, vem, vad det leder till; texterna i `skedeIntro` i varje innehållsfil, i See under `boost.skedeIntro`, i tillämpningarna med `{ord}` och `{objekt}`) och beskrivningen av begreppet. Rutor med klassen `about-note` flyttas automatiskt in i popupen (ersätter beslutet att visa begreppet som text första gången). Hover på dator, tryck på telefon, Esc stänger. Rutor med `about-note small` (slutsidan, tillämpningarnas startsida) ligger kvar som text.
- i-symbolen presenteras tidigt (Dans beslut): på startsidan och modulernas startsidor (`LCA.infoIntroHTML`), och med ett tips vid symbolen tills användaren har öppnat den en gång (`lca.info.sett` i webbläsaren).
- **Vägvisaren** (`LCA.route`) överst i varje steg: huvudvägens etapper, frivilliga steg som avstickare (streckade). Etapperna ligger i `vag` i varje innehållsfil. **Nästa** säger vart den leder ("Nästa: Learning Direction Canvas") och följer med längst ner (sticky).
- **Förmågefällans diagram**: mönstret först, sedan två diagram som var och ett har en fråga och ett svar i ord, namnen vid linjernas slut, er väg tjock och svart, jämförelsevägarna tunna, tonade ytor före och efter plan, svackan utmärkt. Smalare diagram med större text på telefon.

## Slutsidan, version 0.1 (byggd 2026-10-10)
- `slut/` visas bara när Sense, See och Shift är gjorda i följd (Shift-filen bär kedjan). Annars förklarar sidan vad som saknas; modulrapporterna räcker när en eller två faser är gjorda.
- Nås från Shift-rapporten (knapp när kedjan är hel), från startsidan och genom att öppna en Shift-sparfil. Senaste slutsida sparas i `lca.slut.v1`.
- **Framtidsberedskap** (Rohrbeck & Kum 2018, relativt mått): tryck från Sense (starkaste kollisionen; högt = tryck minst 4 och tempo högst 1 till 3 år; måttligt = tryck minst 4, eller minst 3 med tempo högst 3 till 10 år) mot förmåga från See (stegprincipen: lärandeindex under 2 låg, under 3 måttlig, annars hög). Lägen: mer förberedd än trycket kräver, vaksam, sårbar, i fara. Mer förberedd motsvarar neurotic hos Rohrbeck & Kum och beskrivs inte som en styrka.
- **Lärandekurvan** värderas med fyra tecken från Shift (0, 1 eller 2 vardera): uppföljda försök, rörelse i axlarna, lärdomarnas fäste (delade, införda), prövad riktning. Tecknen räknas inte samman (Dans beslut 2026-10-24). Omdömen: för tidigt att säga (inga kursavläsningar), ni har börjat, ni är på väg uppför (minst två tecken uppfyllda), ni har tagit er uppför (alla fyra uppfyllda). Summan används bara för positionen på kurvan. Positionen visas på en S-kurva från oro via insikt och rörelse till fäste.
- Följer den fasta rapportmallen; slutrapporten laddas ner som PDF.

## Utvalda tillämpningar (byggd 2026-10-11)
- `tillampningar/` innehåller fördjupningar som använder de fyra framtiderna från Sense för en särskild fråga. De ligger vid sidan av huvudspåret (Dans namnval: "Utvalda tillämpningar").
- En gemensam motor (`tillampningar/app.js`) för alla fall. Varje fall är ett objekt i listan `fall` i `tillampningar/content.js`: faktorer, bedömningsord, rubriker och rapporttexter. Ett nytt fall kräver ingen ny kod, bara ett nytt objekt och en rad i `tillampningar` i `js/content.js` (startsidan).
- Adress per fall: `tillampningar/?fall=<id>`. Lagring: `lca.tillampning.<id>.v1`. Sparfilens `modul` är `tillampning` och `data.fall` anger fallet.
- Steg: uppgifter (inklusive vilket objekt det gäller), framtiderna (från Sense-filen, eller fyra inskrivna om Sense saknas), faktorer, bedömning per framtid (försvagas, opåverkad, stärks; trolig utveckling, orsaker, åtgärder), syntes (sårbarheter och styrkor räknas fram, mönster, robusta åtgärder, samlad bedömning, hur säkra man är, det som är osäkert), rapport enligt den fasta mallen.
- Resultatet följer med (Dans beslut): `kedja.tillampningar.<id>` (se `LCA.chainFrom`). See läser en tillämpningsfil som en Sense-fil, Shift visar robusta åtgärder i underlaget, slutsidan tar med samlad bedömning, sårbarheter och robusta åtgärder i analys, förslag och detaljer.
- **Fastighetens värdeutveckling** (`fastighet`), från övningarna 5 till 8 i arbetsbladen (Worksheets Chalmers 2025). Tolv värdefaktorer: "Innovations- och lärandeförmåga" är struken (Dans beslut; bedöms i See), "Klimatrisker på platsen" är tillagd som egen faktor (Bernstein m.fl. 2019). Litteraturstöd i Teoriplattformen (Rosen 1974; Sirmans m.fl. 2005; Debrezion m.fl. 2007; Baum 1991; Geltner & de Neufville 2018; Langston m.fl. 2008; Eichholtz m.fl. 2010; Fuerst & McAllister 2011; Carmona 2019; Ahlfeldt & Maennig 2010). 
- Sense-rapporten länkar till Utvalda tillämpningar under Nästa steg.
- Varje tillämpning får en egen utmaning i skede 0 i Sense (Dans beslut), med `fragaMall` (egen fokusfråga), `standard` och `forstaExempel` (vilket exempel per område som läggs in först). Fastigheten: utmaningen "Fastigheters värde och användning" och fyra nya exempel (kontorsefterfrågan, byggnadsdirektivets energikrav, ränte- och riskkänslighet, uppkoppling). Hjälptext under fokusfrågan och på tillämpningens startsida säger att Sense bör göras med objektet i fokus.
- **Nuläge och fällor** (valfritt per fall, `nulage` i fallets innehåll): gruppen anger hur stark varje del är i dag (svag, medel, stark). Delar som är starka i dag men försvagas i minst två framtider pekas ut i syntes, analys, förslag, tabell och sparfil (`fallor`, `fallorNamn`). Kunskapsföretaget kallar dem framgångsfällor (Christensen 1997; Leonard-Barton 1992; Sydow m.fl. 2009), fastigheten inkuransrisker (Baum 1991). Påslaget i båda fallen (Dans beslut, fastigheten på Claudes råd).
- **Kunskapsföretag bortom timmen** (`kunskapsforetag`, Dans namnval, byggd 2026-10-11): timdebiterande, lönetunga kunskapsföretag (konsulter, arkitekter, ingenjörer, jurister, revisorer, byråer). Tretton bärande delar med ett bärande antagande var, bland dem styrning och incitament (Leonard-Barton 1992: styrsystem som kärnstelhet). Innovationskraft är inte en egen del (Dans beslut); den bedöms i See, och inlåsningen fångas av framgångsfällorna. Litteratur: Maister 1993; von Nordenflycht 2010; Dell'Acqua m.fl. 2023; Susskind & Susskind 2015; Christensen m.fl. 2013; Nissen 2018; Flynn & Kowalkiewicz 2018; Tafti 2024; Tafti m.fl. 2022 och 2024; Hinterhuber 2008; Vargo & Lusch 2004; Brynjolfsson m.fl. 2025 (två); Beane 2019; Muench m.fl. 2022. Sense-utmaningen "Kunskapsföretagets affärsmodell" med fem nya exempel.
- **Pröva ett förvärv** (`forvarv`, prototyp v0.21, publicerad 2026-12-21, Dans beslut): för mindre fastighetsbolag som vill växa genom köp (förebild: en deltagare i Smart Built Boost, men tillämpningen är generell). Egen tillämpning, inte en del av fastighetsfallet. Den ska vara tydlig med att den är en framsynsbaserad analys till stöd för due diligence och inte ersätter due diligence; LCA är till för robusta beslut i osäkra marknader och med otillräcklig information (Dans formulering). Tretton faktorer, där gruppen skriver vad köpet förutsätter (köpets bärande antaganden; Walker m.fl. 2001; 2013). Fällorna heter köpfällor (TIL-2). Bedömningen per framtid görs mot kalkylen (sämre än, som, bättre än), samlad bedömning: förvärvet håller inte, håller med villkor, håller. Frågan om det osäkra lyder vad due diligence eller förhandlingen måste klarlägga, och svaret blir ett eget förslag i rapporten. Förvaltningsbördan som faktor och avgränsningen mot due diligence är omdömen, inte forskning (står i Teoriplattformen). Sense-utmaningen Förvärv av fastigheter med tre nya exempel ur branschrapporter (Handelsbanken, Fastighetsägarna, ULI och PwC, Realtid; underlaget ligger i Dans mapp för Hagaliden Gruppen, 02 Sense). Inga nya källor i litteraturlistan.
- Digital infrastruktur: uppkopplingen har stöd (Ahlfeldt, Koutroumpis & Valletti 2017); digitala tjänster (lås, bokning, sensorer) är nyare, underlaget mest branschrapporter, och faktorn är starkt scenarioberoende.

## Litteraturgranskning (prototyp v0.17, 2026-12-08)
- Princip (Dans beslut): varje källa i litteraturlistan ska finnas i fulltext i Dans mapp Litteratur (LCA v2.0). Böcker som inte finns där ersätts med tidskriftsartiklar. Undantag: Christensen 1997 och Nissen 2018 (med Flynn & Kowalkiewicz) står i Dans hylla.
- Ersättningar: Argyris 1976 (för Argyris & Schön 1978), Baum 1994 och Pourebrahimi m.fl. 2020 (för Baum 1991), de Neufville, Scholtes & Wang 2006 (för Geltner & de Neufville 2018), Godet 2000 (för Vester 2007 och Godet 1994), Kanter 1979 och Maynard, Gilson & Mathieu 2012 (för Kanter 1977), Osterwalder, Pigneur & Tucci 2005 (för Osterwalder & Pigneur 2010), Schoemaker 1995 och Phadnis m.fl. 2015 (för van der Heijden 2005, vindtunneln), Thomke 1998 (för Thomke 2003), Walker, Rahman & Cave 2001 och Walker, Haasnoot & Kwakkel 2013 (för Dewar 2002, bärande antaganden), Wright, Bradfield & Cairns 2013 (för Ramírez & Wilkinson 2016) och Berwick, James & Coye 2003 (för Solberg m.fl. 1997). Lempert m.fl. 2006 tillagd. Strukna: Appelbaum m.fl. 2000, Maister 1993, Susskind & Susskind 2015 och (v0.19) Levitt & March 1988, som inte citerades. Blumberg & Pringle 1982 återges via Marín-García & Martínez Tomás 2016.
- Dell'Acqua m.fl. är den publicerade artikeln (Organization Science 37(2), 2026). ISO 56002 anges som SS-EN ISO 56002:2021 (ISO 56002:2019).
- Nya källor ska läggas i mappen Litteratur innan de citeras.

## Flödesbilden i Om metoden (prototyp v0.17)
- Under Upplägg visas en bild av aktivitetsflödet: de tre faserna med sina steg, vad varje fas lämnar vidare, lärperiodens slinga i Shift, Utvalda tillämpningar som avstickare och slutrapporten. Texterna ligger i `om.flode` i `js/info.js`, koden i `flodeHTML` i `js/info-app.js`, formen i slutet av `css/style.css`. Ändras stegen i en modul ska bilden ändras i samma omgång.

## Kontrollera metoden (prototyp v0.18, 2026-12-08)
- Överst på Spårbarhet (`#kontroll`): tre vägar för utomstående (Dans beslut): följ en rekommendation bakåt (10 minuter), stickprov på tre regler (30 minuter), granska helheten (några dagar). Den fullständiga granskningen görs med Dans LCA granskningsguide.docx och arbetsboken, som beställs av upphovsmannen; de publiceras inte och behöver uppdateras till aktuell version innan de lämnas ut. Tre frågor och en kontrollmall (CSV med alla regler och tomma rader). Texterna i `kontroll` i `js/sparbarhet-data.js`; exemplen i stickprovet (SEE-8, SEN-4, SEE-3) ska ändras om reglerna byter ID.

## Fast rapportmall (alla moduler och slutrapporten)
- Varje rapport börjar med **Sammanfattning**, **Analys** och **Förslag**, därefter rubriken **Detaljer**. Mallen finns i `LCA.reportBlock` och `LCA.reportPDF` i `js/lca.js`.

## Gränser i verktygen
- Avsnittet Gränser och skalsteg i Teoriplattformen (`js/info.js`) beskriver principerna: steg mellan nivåer, ett helt skalsteg, skalans etiketter, fler än en framtid (Lempert m.fl. 2003) och att tecken inte räknas samman. Rena designval utan källa (urvalet av fem trender, framtid till See, styrkans villkor) är uppräknade där. Nya gränser ska följa en av principerna eller läggas till som designval.
- Granskningen hösten 2026: guide och arbetsbok (LCA granskningsguide.docx, LCA granskning arbetsbok.xlsx) i Dans mapp för LCA v2.0.

## Spårbarhet (byggd 2026-10-24)
- `sparbarhet/` visar reglerna, alla texter som verktygen kan visa (med när de visas och källa) och litteraturen med vad den bär, med nedladdning som CSV, samt en ändringslogg. Länkas från Om metoden och Teoriplattformen.
- Texterna och litteraturen byggs i webbläsaren direkt ur innehållsfilerna (`js/sparbarhet.js`; sidan läser in varje content.js och sparar undan `window.CONTENT`). Mönstren som anger Visas när och källa per text ligger i `MAP` i `js/sparbarhet.js`.
- Reglerna, vad källorna bär och ändringsloggen ligger för hand i `js/sparbarhet-data.js`. **När en regel i koden ändras ska motsvarande regel där ändras i samma omgång, och varje publicering får en rad i ändringsloggen.**
- Om metoden har avsnittet Hur verktygen är gjorda med Dans formuleringar (ordagrant): "Verktygen är utvecklade av Dan Engström, och digitaliserade med stöd av Claude Opus 5.5." och "Granskat av upphovsmannen. Ytterligare detaljgranskning pågår." Den andra raden ändras när Dans detaljgranskning är klar.

## Begrepp, Om metoden och Teoriplattform
- `teori/` (Teoriplattform) innehåller resonemanget om metodens vetenskapliga grund och hela litteraturlistan, i `js/info.js` under `teori`. Den nås från Om metoden, Begrepp och startsidan.
- Rapporterna listar inga källor; de hänvisar till Teoriplattformen (`LCA.teoriHTML`, `LCA.TEORI`). Nya källor läggs i `js/info.js`.
- `begrepp/` är en sökbar begreppslista; `om/` beskriver bakgrund, upplägg, mål, upphovsman och kontakt (dan@mickla.se, 0709 60 70 76). Innehållet ligger i `js/info.js`.
- Länkarna Begrepp och Om metoden finns i sidhuvudet på alla sidor och öppnas i en ny flik så att körningen inte avbryts.
- Beskrivningen av ett begrepp eller en canvas ligger i popupen vid i-symbolen, med länk till begreppslistan (sedan v0.7).

## Introduktionsfilm
- `video/intro.mp4` (103 sekunder, 1280×720, H.264, cirka 3 MB, text men inget ljud), `video/intro.webm` (VP9) och `video/intro-poster.jpg` (bild ur titelscenen) visas på startsidan med en nedladdningslänk. Texterna på startsidan ligger i `js/content.js` under `film`; räkna upp `?v=` i sökvägarna när filmen byts, så att webbläsare inte visar den gamla.
- Gjord om 2026-10-31 (Dans beslut): gränssnittet från v0.7 och en ny scen om Förmågefällan i Shift-delen. Manus: titel, varför, ledningsrummet, tre faser, Sense (fokus, Collision Map), See (profil, diagnos), trimrodret, Shift, Förmågefällan (skylt, spelvecka, avslöjande), Learning Direction Canvas, kursavläsning, slutsidan, vad ni får, avslutning.
- **Produktionen ligger i `tools/film/`** och ska användas när verktygen ändras märkbart:
  1. Servera arkivets rot: `python3 -m http.server 8765`.
  2. Skärmbilder med exempeldata (Engströms Mickla AB, påhittade svar): `cd tools/film && python3 sense.py http://localhost:8765/ shots/ && python3 see.py http://localhost:8765/ shots/ && python3 shift.py http://localhost:8765/ shots/`. Varje skript läser föregående moduls sparfil, så ordningen spelar roll. `common.py` tar bara arbetsytan, utan klistrat sidhuvud.
  3. Rendera: `python3 render.py` (en bild per ruta, 25 per sekund, ur `film.html`; `ONLY=id1,id2` renderar enstaka scener).
  4. Koda: `python3 encode.py` (övertoningar på 0,5 sekunder, skriver till `video/`). Koda gärna om WebM med `-deadline good -cpu-used 3 -crf 40`.
- Manuset, scenernas längd och panoreringen (`fran`, `till` i skärmbildens pixlar) ligger i `MANUS` överst i `tools/film/film.html`. Skärmbilderna (`tools/film/shots/`) checkas inte in.

## Navigering och sparande
- Länken Hem finns i sidhuvudet på alla sidor utom startsidan. Körningen sparas löpande i webbläsaren, och varje modul minns senaste steg (`state.steg`), så Fortsätt tar användaren tillbaka exakt dit hen var.
- Knappen Spara sparfil finns på varje steg i alla moduler, eftersom webbläsarens lagring kan tömmas (privat läge, rensning, annan dator).
- Shift kan ladda ner en kalenderfil (.ics) med datum för start, kursavläsning och lärperiodens slut.

## Struktur för flera moduler

- Landningssidan ligger i roten: `index.html`, `js/app.js`, `js/content.js`.
- Modulerna ligger i egna mappar: `sense/`, `see/`, `shift/`, med egen `index.html`, `app.js` och `content.js`. Slutsidan läggs i `slut/`, Utvalda tillämpningar i `tillampningar/`.
- Gemensamt: `css/style.css`, `vendor/` och `js/lca.js` (sparformatet).
- Alla moduler ligger på samma domän och delar webbläsarens lokala lagring. Nycklar: Sense `lca.sense.v1`, See `dialogverktyget.v1`, Shift `lca.shift.v1`, överlämning mellan sidor `lca.overlamning`.

## Gemensamt sparformat (`js/lca.js`)

```
{
  "lca": 1,
  "modul": "sense" | "see" | "shift",
  "version": "…", "skapad": "…", "andrad": "…",
  "organisation": { "namn": "", "typ": "grupp|individ", "deltagare": "" },
  "data":   { … },   // modulens egen körning
  "lamnar": { … },   // det modulen lämnar vidare, fast format
  "kedja":  { "sense": {…}, "tillampningar": { "<id>": {…} }, "see": {…} }   // tidigare modulers lamnar
}
```

- **Sense lämnar:** `scenario {namn, text}`, `kollisioner [{namn, tryck, tempo, synlighet, antagande}]`, `fokus []`, `robustaAtgarder []`.
- **See lämnar:** `scenario`, `index`, `form`, `omdome`, `valda [{id, namn, niva, axlar {formaga, mandat, vilja, tilltro}, svagastAxel [], beslut, atgard}]`, `styrka`, `egnaAtgarder`.
- **Shift lämnar:** `riktning [lärandefrågor, med varde, vardeTid, vardeSynts]`, `tester [{testkort, larkort}]`, `skyddadTid {timmar, narSlapar}`, `spel {spelat, axel, monster, text, hypotes}`.
- **En tillämpning lämnar:** `id`, `namn`, `objekt`, `samlad`, `samladIndex`, `sakerhet`, `sarbara []`, `styrkor []`, `robustaAtgarder []`, `scenarier [{namn, utveckling}]`, `monster`, `osakert`.
- Varje modul läser vilken tidigare fil som helst. Saknas underlag frågar modulen kort efter det, och rapporten anger vad som saknats.
- Gamla sparfiler från See (`app: "dialogverktyget"`, utan kuvert) läses fortfarande.
- Slutsidan behöver bara den sista filen i kedjan, eftersom `kedja` bär med sig allt tidigare.

## Formgivning

- Grafisk profil (beslutad och publicerad 2026-10-29): knyter an till mickla.se. Svart sidhuvud med ormen, vit arbetsyta på ljusgrå botten (`#f3f3f1`), raka hörn (`--r` 3px), inga mjuka skuggor.
- Färg bär betydelse, inget annat: svart (`#141414`) är ni och era val, rödorange `--weak` (`#d1431d`) är svaghet och risk, blått `--strong` (`#1e5fcc`) är styrka och möjlighet. Samma färger i diagram (hårdkodade i varje `app.js`) och PDF.
- Typsnitt, självhostade i `vendor/fonts` (SIL Open Font License): Poppins 600/700 i rubriker och knappar (som mickla.se), IBM Plex Sans i brödtext, IBM Plex Mono i etiketter, siffror och skalvärden. PDF-rapporten använder fortfarande Helvetica.
- Landningssidans scen: mörkt band med lärandekurvan som ett penseldrag (`curveSVG` i `js/app.js`), tre punkter Sense, See, Shift.
- Ett steg per skärm, tydlig Nästa och Tillbaka, fungerar på telefon.
- PDF-rapport skapas med jsPDF och svg2pdf i `vendor/`.

## See i korthet

- Tolv förmågor i fyra fält: Upptäcka, Välja, Pröva, Förändra (`boost.kvadranter`). Skala 0 till 4 med halvsteg.
- **Stegprincipen** (Dans beslut 2026-10-24): skalan har fem nivåer och texterna (omdöme, Internt, Ta hjälp med att, åtgärd per beslut) gäller de fyra stegen mellan dem. Ett värde hör till steget från den nivå man har nått: 0 till 0,5 steg 1, 1 till 1,5 steg 2, 2 till 2,5 steg 3, 3 till 4 steg 4 (`gransvarden` 1 / 2 / 3). Värdet avrundas till en decimal före jämförelsen, som det visas. Stöd: Pöppelbuß & Röglinger 2011.
- **Skalstegsprincipen** (Dans beslut 2026-10-24): en skillnad räknas när den är minst ett helt skalsteg (`skalsteg` 1): svagaste axel, mandatglapp, tilltroglapp, spridning mellan deltagare i facilitatorläget och profilens form (1 och 2 steg). Stöd: Norman, Sloan & Wyrwich 2003.
- Beslutsvarningarna följer skalans etiketter: vilja under Stämmer delvis (högst 2,5) är låg, från Stämmer ganska bra (minst 4) hög.
- De 3 lägst skattade förmågorna föreslås (fler vid lika värden); gruppen kan byta med motivering. En tydlig styrka lyfts fram om den ligger minst 1,0 över medianen och är minst lika stor som dippen.
- För valda förmågor: förmåga (K1, K2), mandat (formellt F1, F2 och upplevt U1, U2), vilja (V1, V2) och tilltro (T1), alla som påståenden på samma skala 1 till 5. Förmågeaxeln var tidigare nivån + 1; äldre körningar utan K1 och K2 räknas fortfarande så tills påståendena är besvarade. Den svagaste axeln styr riktningen för Shift. Tilltro motsvarar change efficacy (Weiner 2009).
- Beslut per förmåga: Ja, Fortsätt, Utred, Vänta, Nej. Vänta och Nej får automatiska tillägg.
- Granskning 2026-10-24 (Dans beslut): lärandeindex (Dawes 1979; OECD & JRC 2008), nivåskalan (Becker m.fl. 2009; Pöppelbuß & Röglinger 2011) och varje förmåga har egna källor, se `formagaKallor` i `js/sparbarhet-data.js` och See-stycket i Teoriplattformen. MatchUp är historik, inte längre en typ av grund. Alla 400 texter prövades; 42 ändrades (underlag: LCA See texter granskning.xlsx i Dans mapp för LCA v2.0). Nya texter ska följa stegprincipen (texten leder från nivån till nästa), skilja sig mellan besluten och vara handlingsbara.
- Forskningsunderlag: se historiken i chatterna i projektet "Learning Curve Approach"; viktigast är Fred & Mukhtar-Landgren 2022, Weiner 2009, Michie m.fl. 2011 (COM-B), Blumberg & Pringle 1982, Zahra & George 2002, Teece 2007, Eriksson 2013 och Jacobsson & Linderoth 2026.

## Test

Kör hela flödet i en webbläsare (Playwright med Chromium finns i molnmiljön) innan något föreslås för publicering, både i datorstorlek och telefonstorlek, och kontrollera PDF-rapporten.
