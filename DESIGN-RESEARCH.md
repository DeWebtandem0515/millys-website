# Design research — Milly's (espresso & lunchbar, Sneek)

Onderzoek naar referentiesites, bekeken op 1 december 2026 met Playwright, desktop (1440×900) en mobiel (390×844). Fonts en kleuren komen uit `getComputedStyle` en `document.fonts`. Screenshots staan in de scratchpad (`research/`).
Brandpalet Milly's: cream #E3D8CD · nude #D4B8A8 · taupe #A08873 · dusty rose #BD9B96 · espresso #41240F · soft black #231F20 · dun elegant serif-logo.
Art direction: *Amsterdamse hotspotcultuur × Parijse café-elegantie*, editorial/fashion-magazine.

**Status per site**
| Site | Status |
|---|---|
| chun-amsterdam.com | Bekeken (desktop + mobiel, hover + menu getest) |
| saintjean.nl | Bekeken (home, menu, Visit Bakery, footer) |
| hetkoekemannetje.nl | Bekeken (home + Onze winkels) |
| fabelfriet.nl | Bekeken |
| bunbun.amsterdam | Bekeken |
| leniche.nl | Alleen een onderhoudspagina ("Website coming soon"). Op desktop gaf de eerste poging een HTTP2-fout, de tweede poging werkte. |
| activecolor.com/work/van-stapele | Bekeken, plus de live site vanstapele.com |
| Lourens Amsterdam | Geen eigen website gevonden. Listings verwijzen alleen naar Instagram. Instagram is gedeeltelijk bekeken (profiel en 3 posts zonder login, daarna een loginwall). lourens.nl is een ander bedrijf (magazine & events). |
| joejuice.com | Bekeken |
| bagelsbeans.nl, patspoffertjes.nl, pizzabeppe.nl, canela.amsterdam | Bekeken |
| smorgasbord.studio/work/lot61 | Bekeken (slideshow) |
| scandinavianembassy.nl | Bekeken via http. HTTPS geeft een ongeldig certificaat. |
| Café Kitsuné, EL&N, GAIL's, Blank Street, Lune, Ole & Steen, Buvette, Glossier, Aesop | Bekeken |
| Rhode | Alleen desktop bekeken. Mobiel liep tegen een time-out aan. |
| Ralph's Coffee (ralphlauren.com/ralphs-coffee) | **Niet bereikbaar**: botblokkade ("Access denied"). ralphscoffee.com reageert niet. |
| Sézane | **Niet bereikbaar**: HTTP 403 (botblokkade) |

---

## 1. CHUN — chun-amsterdam.com (35%)

**Eerste indruk.** De site voelt rustig en grappig tegelijk, als een conceptstore. Er is bijna geen tekst. Hij is gebouwd in Framer. Branding en website zijn van 27b, de illustraties van Jin Kitamura.

**Hero.** Een volledig crèmekleurig scherm met alleen het woord "CHUN", enorm groot (~250px) in een bruine sans. Onderaan staat een kleine serif-regel "Keep Scrolling". Er is geen foto en geen CTA.

**Typografie.**
- **GT Alpina** (serif, regular) voor de kop-zinnen ("Toast shop with matcha and coffee") en de kleine labels.
- **ABC Walter Neue Medium** (sans, uppercase, ~2px letterspacing) voor de wordmark en de grote productnaam ("MATCHA", 70px).
- Het contrast zit in één serif en één sans, met extreme schaalverschillen: een gigantisch woord naast 11px-labels.

**Kleur.** Bijna monochroom: crème #FFF9EF als achtergrond en twee bruintinten (#795E3F en #654A2B) voor alle tekst. Kleur komt alleen uit de foto's en de illustraties. Dat ligt heel dicht bij het palet van Milly's.

**Navigatie.**
- Er is geen menubalk. Linksboven staat een klein vierkant illustratie-icoon, rechtsboven één omkaderde knop "CAFÉ MENU".
- Die knop opent een overlay met de wordmark als ghost-achtergrond en drie omkaderde knoppen, één per vestiging. Elke knop opent de menukaart van die vestiging als PDF.

**Grafische elementen (de signatuur).**
- Het logo-icoon linksboven wisselt per sectie: een hond met beker, een kat, een koffiekop, een matchabezem. Het zijn handgeschilderde "stickers".
- Kernwoorden in de kopregel hebben een **stippel-onderstreping**. Bij **hover verschijnt een geschilderde illustratie** (toast, matchakom) onder de cursor.
- Links staan tussen haakjes: "(Google Maps)", "(Buy Now)". De locatiekiezer is opgebouwd als radioknoppen: "( • ) Berenstraat".

**Fotografie.** Interieurfoto's in een smal staand kader, gecentreeerd met veel lucht eromheen: licht hout, wit, daglicht. De ene productfoto (iced matcha in glas op een lichtgrijze achtergrond) beslaat het volle scherm.

**Whitespace/grid.** Extreem veel lucht. Elke sectie is ongeveer één viewport met één idee. De vestigingsinfo staat klein in de hoeken: de kiezer links, adres en tijden rechts, de foto in het midden.

**Scroll/interactie.** Per vestiging scroll je door foto's terwijl het adresblok blijft staan (sticky-achtig). Het icoon wisselt mee. De hover-illustraties geven de site veel speelsheid zonder dat het druk wordt.

**Mobiel.** Dezelfde opbouw in één kolom. De locaties hebben een pager "1 2 3". Adres en "(Google Maps)" staan gecentreerd onder de foto. Geen horizontale overflow.

**CTA's.** Bijna niets: "CAFÉ MENU", "(Google Maps)", "(Buy Now)" (naar de aparte matcha-webshop chunmatcha.com) en "available positions".

**Footer.** Minimaal: "Join the team / Contact", Instagram en TikTok in kleine caps, credits in 7px.

**Fysieke locatie.** Dit is de kern van de site. Per vestiging staan er een adres, "EVERYDAY 10:00–17:00", een Maps-link en sfeerfoto's van het interieur. De site verkoopt de plek, niet het product.

## 2. SAINT-JEAN — saintjean.nl (25%)

**Eerste indruk.** Een strakke Shopify-shop met de houding van een modemerk: klinisch wit, één elektrisch blauw accent en grote food-fotografie.

**Hero.** Een statement in hoofdletters over de volle breedte, ~53px in **elektrisch blauw #3F31EB**: wat ze zijn en waar ("…in the Jordaan, Amsterdam"). Direct daaronder staat "SHOP" met drie tegels zonder marge ertussen.

**Typografie.** Alles in **Helvetica/Arial**, gewicht 400, zonder serif. Het onderscheid komt uit uppercase, maat en het blauw. De wordmark "SAINT-JEAN" is een brede, lichte grotesk.

**Kleur.** Wit, zwart #030303 en blauw #3F31EB. Het blauw komt terug in de announcement-bar, de nieuwsbriefband en de hero-tekst. Warmte komt volledig uit de foto's: houten tafels, amberkleurig daglicht.

**Navigatie.**
- Een hamburger links, de wordmark gecentreerd, en account, zoeken en tas rechts.
- Het menu schuift van links in met drie items in kleine caps: "SHOP & PRE-ORDER +", "VISIT +", "CAREERS".

**Fotografie.**
- Bovenaanzicht van gebak op warm hout en ruw keramiek.
- Interieurfoto's in de stijl van een interieurmagazine: droogbloemen, natuursteen, een menubord op de muur.
- Teksten staan als kleine witte labels in de foto ("Bakery: baked goods · specialty coffee").

**Grid.** Rand-tot-rand-tegels in 3 en 4 kolommen zonder tussenruimte, met tekst op 7px van de rand. Het oogt als een magazinelayout.

**Product/menu.** "SAINT-JEAN FAVOURITES" toont 4 tegels met kleine naam en prijs eronder plus "VIEW ALL →". Pijl-links (→) worden overal consequent gebruikt.

**Fysieke locatie.**
- Een aparte sectie "VISIT" met twee grote foto's (Bakery en Deli), elk naar een eigen pagina.
- Die pagina heeft een hero-foto met "SAINT-JEAN BAKERY", een korte tekst over het pand en adres + tijden in een rustige tweekolomsopzet.
- De footer toont beide adressen met openingstijden.

**Mobiel.** Een doorlopende ticker in de announcement-bar. De hero-tekst blijft groot en blauw. De tegels worden één kolom. De nieuwsbrief staat als blauwe band boven de footer.

**Minpunt.** De Shopify-cookiebanner is groot en blijft hangen.

## 3. LOURENS Amsterdam (15%) — beperkt bekeken

- **Geen website gevonden.** Aggregators verwijzen alleen naar instagram.com/lourensamsterdam.
- **Op Instagram zichtbaar zonder login:**
  - Logo: een dunne, hoge serif-wordmark "LOURENS" in olijf/khaki, met eronder "AMSTERDAM" in gespatieerde kapitalen en een jaartal, in een crèmekleurige cirkel.
  - Bio: "bakery | bread | croissants | coffee | books", met tijden en adres (Oude Leliestraat 15) plus een Google Maps-link.
  - De 3 zichtbare posts: de bakker met een bakplaat in de deuropening (het huisnummerbordje "15" in beeld), een reel met een witte serif-overlay ("Your New Winter Obsession") en een gestylde catering-tafel.
- **Afgeleid:** de toon is "heritage-luxe". Een dunne serif en gespatieerde kapitalen geven het gevoel van een Parijse maison. De voordeur en de rij wachtenden zijn zelf het beeldmerk. Dit sluit het dichtst aan bij het logo van Milly's.
- De rest van de feed en de stories zijn niet bekeken (loginwall).

## 4. Het Koekemannetje — hetkoekemannetje.nl (10%)

- **Eerste indruk.** Een warme, nostalgische Amsterdamse merkwereld met een commerciële Shopify-shop.
- **Type.** **Crimson Pro** (serif) voor de koppen en een uppercase serif-wordmark. **Poppins** voor de body en de knoppen.
- **Kleur.** Zalm/koraal #FD8B75 (header en footer), poederroze #FFEBE7 (secties), diepgroen #285E3E voor de knoppen.
- **Hero.** Een video met een sterke blur en een gecentreerde serif-kop in hoofdletters plus een groene knop "Bestel nu".
- **Grafische elementen.**
  - Een gouden reuzenrad-illustratie die rechtsonder meeloopt.
  - Een zwevende cookie-badge linksonder.
  - Geïllustreerde limited-edition blikken en een geïllustreerde winterbanner.
  - Het merk heeft veel "dingen": blikken, karakters, een Cookie Cruise.
- **Product.** Producttegels op een marmeren ondergrond. Koekjes staan vrijstaand in een rij met serif-namen. "Stel je trommel samen" is een configurator.
- **Social.** Een carrousel met Instagram-video's waarin producten te kopen zijn.
- **Fysieke locatie.** De pagina "Onze winkels" heeft een accordeonlijst van vestigingen met ronde pijlknoppen, adres en tijden, plus een grote winkelfoto.
- **Minpunten.**
  - Een newsletter-popup met een donkerblauwe nachtillustratie verschijnt direct.
  - Er stapelen zich veel overlays op: cookie-badge, reuzenrad en een sticky "Bestel nu!".
  - Op mobiel bedekken die zwevende elementen content.

## 5. Joe & The Juice — joejuice.com (10%)

- **Type.** **Roboto Flex** (uppercase, 600) voor de koppen en **Roboto Condensed** voor de productnamen. De wordmark is een smalle, hoge grotesk.
- **Kleur.** Antraciet #25282B als basis, wit en het roze #F7C0D8 als enig accent ("Joe App!", "NEAR YOU").
- **Hero.** Een productfoto (handen met tosti) op een roze gestreept gordijn. Daaronder één kop, de subregel "Find a store near you" en twee pilknoppen: wit "SEE THE MENU" en zwart "GET THE APP".
- **Product.** Een horizontale carrousel "Most popular products" met de productnaam in kapitalen boven de foto en een zwarte pil "ADD TO BASKET" in de foto.
- **Fysieke locatie.**
  - Een sterke sectie "FIND A JOE & THE JUICE NEAR YOU" met een carrousel van winkelkaarten.
  - Elke kaart heeft een gevelfoto, adres, een **live open/dicht-status** (groen of rood bolletje met tijden), een badge "NEAREST" en een hartje.
- **Toon.** Brutaal en jong ("get free sh*t with the Joe App").
- **Mobiel.** Hamburger links en logo in het midden. De footerkolommen worden accordeons. Er zweeft rechtsonder een toegankelijkheidsknop.
- **Les.** Openingsstatus en "dichtstbijzijnde" zijn de sterkste conversie-elementen. Het grid en de typografie zijn generiek.

## 6. Fabel Friet — fabelfriet.nl

- **Type.** **Rufina** (serif) in goud #FFD700 voor de grote koppen en **Work Sans** voor de body.
- **Kleur.** Diep marineblauw #0E1E4F met goud. Daarnaast zijn er secties met een marmertextuur.
- **Grafische elementen.**
  - **Ronde gouden spiegellijsten** als kader voor food- en gevelfoto's.
  - Een rand van echte aardappelen onderaan de hero en de footer.
  - Gekantelde fotokaarten.
- **Menu.** Omkaderde kaarten op navy in de stijl van een krijtbord. Elk item heeft een **NL-naam | EN-vertaling in cursief** en de prijs in superscript-centen. "Stel zelf samen" werkt in drie stappen.
- **Locaties.** Vijf kaarten met een gevelfoto, de straatnaam als serif-kop, tijden en twee gele pilknoppen "Route" en "Lees meer". De footer herhaalt alle adressen met pin-iconen.
- **Overig.** Een zwevende WhatsApp-knop, FAQ-accordeons, review-kaarten en een taalkiezer met 6 talen.
- **Minpunten.**
  - Een zeer lange onepager (~18.600px).
  - De navigatie bestaat uit kleine witte tekst op een transparante balk.
  - De toon is iets te "toeristisch-goud" voor Milly's.

## 7. BunBun — bunbun.amsterdam

- **Type.** **Tommy Soft** (licht, afgerond) voor de body, **Playfair Display** voor kleine koppen ("About", "Opening Hours") en een handgetekende groene wordmark met de tagline "MADE FROM CROISSANT DOUGH".
- **Kleur.** Lichtgrijs/wit met olijfgroen voor het logo en een perzikkleurige pilknop.
- **Opbouw.**
  - De intro "smallest bakery in the Netherlands…" staat naast een foto.
  - Daarna volgen een foto-slider met drie beelden, het "About"-verhaal van de twee oprichters en 4 portret-video's in reel-stijl met een play-knop.
- **Footer.** Groot logo, contact, "Everyday 10:00–18:00 (until the last bun is sold out)" en TikTok/Instagram als ronde iconen.
- **Les.**
  - Het verhaal ("kleinste bakkerij", "tot de laatste bun op is") werkt sterker dan het design. Reels als content passen bij de doelgroep.
  - De uitvoering is een generiek template, met dunne grijze body-tekst die slecht leesbaar is.

## 8. Le Niche — leniche.nl

- Alleen een onderhoudspagina. Op een gevelfoto met een crème waas ligt een donkerrood kader met het logo: een monogram plus "Le Niche" in de dunne display-serif **Italiana** en de tagline "HAUTE FRITUUR".
- De body staat in **Cormorant Infant** (crème #F9DAB7) en eronder hangt een oranje balk "Website coming soon!".
- **Les.** Een frituur positioneren als "haute" via een dunne serif, een monogram en diep bordeauxrood. Dezelfde truc (een alledaags product elegant brengen) is relevant voor een lunchbar in Sneek.

## 9. Van Stapele — case ActiveColor + vanstapele.com

- **Case-pagina.** **Archivo** extra bold en Inter. Een standaard bureau-case met genummerde hoofdstukken (01–05) en twee Indigo Design Awards in 2021.
- **De live site zelf** is het interessante deel:
  - Een volledig **handgeschilderde wereld**. Scrollen brengt je van de etalage met drie kinderen die naar binnen kijken naar een fornuis waarvan de ovendeur opengaat met koekjes.
  - Type: **EB Garamond** plus het scriptfont **Marsheilla**. De kleur is saliegroen #9AB9AD met crème #F6EDE4.
  - Openingstijden en de garantietekst ("koek tot 16:00") staan klein linksonder in de hero, met een pin-icoon.
  - Op mobiel is dezelfde geschilderde scène verticaal gecomponeerd.
- **Les.** Scrollen als binnenlopen in de winkel ("through the shop window"). Eén product, één verhaal, maximale sfeer. Wel duur en zwaar om te maken.

---

## Secundair (kort)

**Bagels & Beans**
- **Niveau Grotesk** Black, uppercase, met een kalligrafisch "&". Kleuren: zandbeige #ECD5AB, olijf #55601C, roestoranje #A64E17, bruin #422918.
- Collage-composities met kolibrie, koffiebonen, bloemen en vrijstaande bagels. Speels, maar druk.
- De zoekbalk "Vind jouw vestiging" staat direct in de hero, naast de pillen "Menukaart" en "Bestellen".

**Pat's Poffertjes**
- **Kalnia** (serif met karakter) plus Europa Nuova, in bordeaux #5C1210 en crème.
- Live "Vandaag open tot 20:00 uur" met een groene stip in de hero.
- Locatiekaarten met de volledige weektabel en "Routebeschrijving".
- Het menu is een geïllustreerde menukaart als afbeelding, met een embedded Instagram-feed en Google-reviews.
- Let op: 24px horizontale overflow op desktop.

**Pizza Beppe**
- **GT Walsheim** bold uppercase in enorme maten (132px). Zwart op poederroze #F3D8E0, met een zwart-wit-portretgrid van het personeel.
- Marquee-banden met ingrediënten ("SAN MARZANO · FIOR DI LATTE · BASIL") over de foto's.
- **Sticky CTA-balk onderaan** (Gift card / Order & pickup / Book a table) en WhatsApp. Een sterk voorbeeld van altijd-zichtbare acties.

**LOT61 (Smörgåsbord)**
- Een case-slideshow met de rode geometrische wordmark op roze, renders van het interieur (roze/groen, baksteen, ronde terminals), parasols en cold-brew-flessen.
- De studio-site zelf: **Akkurat** 12px op zwart.
- **Les.** Eén merkidee dat doorloopt van gevel tot fles. Interieur, verpakking en web zijn één systeem.

**Scandinavian Embassy**
- Een monospace/typewriter-font (**ScandinavianTypewriter**) in grijs op #F8F8F8, met twee fototegels "food" en "coffee" (zwarte labels met pijl) en een Google Map.
- De map toont "For development purposes only": een kapotte API-key.
- **Les.** Ingetogen en Scandinavisch, maar technisch verwaarloosd. Een kapotte kaart kost vertrouwen.

**Canela**
- **Instrument Serif** met negatieve letterspacing en *cursieve accenten* in roest ("Warm. Gooey. *Irresistible.*"), DM Sans voor de UI en Caveat als handschrift-annotatie ("The Classic" met pijltje).
- Crème #FCF9F2, chocoladebruin #442B22 en roestoranje.
- Een productkiezer als lijst met ronde thumbnails die de grote foto wisselt.
- Twee vestigingskaarten met tijdentabel en "Get directions ↗", en een sticky header met de pil "Order now".
- Dit is qua toon het dichtst bij Milly's.

## Internationaal (kort)

**Café Kitsuné (maisonkitsune.com)**
- Een editorial magazine-layout: grote serif-koppen in hoofdletters, kleine kicker-labels ("CAFÉ KITSUNÉ X"), collabs als verhaal en de script-wordmark.
- Body in LL Brown. Café en mode lopen in elkaar over.

**EL&N London**
- Gotham + DM Serif, poederroze UI en "Instagrammable" bloemengevels als hero.
- Drie concepten in kaarten met pastelgroene pilknoppen. Zoet, maar commercieel druk.

**GAIL's**
- **BasisGrotesque** bold uppercase met ruime letterspacing, plus het handschrift-font **Sprig** als hero ("gifts to eat or keep").
- Donkere moody food-fotografie en kicker-labels ("OFFICE FEASTING").
- Een sterke combinatie van strakke grotesk en handschrift.

**Blank Street**
- **Lay Grotesk** extra bold, klein. De wordmark is "■ST".
- Fotografie als modecampagne: modellen, monochrome sets in bruin of groen, producten op gekleurde vlakken.
- Seizoensdrops ("Winter 2026") worden als collectie gebracht. Dit is het beste voorbeeld van "fashion-campagne voor koffie".

**Lune Croissanterie**
- Zwart, **DIN Next**, enorme "ORDER NOW"-typo en losse lijnletters (L, U) als graphic.
- Een verticaal "Menu"-label aan de linkerrand. Laboratoriumachtige precisie, dramatisch belicht.

**Ole & Steen**
- Een brede gespatieerde uppercase brand font op beige, plus een tegelrij "FESTIVE DANISH / THE OLE & STEEN / MENU".
- "Find a bakery" staat in de top-nav. Netjes, maar traag: een groot deel van het scherm bleef leeg tijdens het laden.

**Buvette**
- Een letterpress-poster met enorme blauwe houtletters als hero. **Livory** en Mrs Eaves (klassieke serif) in staalblauw en bordeaux.
- Een cursieve intro, steden als nav (New York · London · Tokyo · Seoul) en een vignet-illustratie. Dit is de puurste "Parijs-café"-referentie.

**Glossier**
- Apercu, en Black Friday in vol kobaltblauw met lijntekeningen van producten. Er verscheen direct een modal popup.
- **Les.** Een vlakke merkkleur met lijnillustraties werkt sterk, maar agressieve popups niet.

**Aesop**
- **Suisse Int'l** 400 op warm crème #FFFEF2 en antraciet. Ingetogen productkaarten (naam, korte beschrijving, maat, prijs) en kicker-labels in de accentkleur.
- Niet alle afbeeldingen laadden in de headless browser.
- **Les.** Rust, typografische hiërarchie en een warme off-white.

**Rhode** (alleen desktop)
- Een kleine lowercase wordmark en een fashion-campagnefoto met witte tekst onderaan ("Tinsel all the way.").
- Productkaarten op lichtgrijs met de naam en prijs in kleine kapitalen. Een locatie- en valuta-modal blokkeerde de pagina.

**Ralph's Coffee, Sézane**
- Niet bereikbaar / niet bekeken (botblokkade, 403).

---

## Patronen over alle sites

1. **De plek is het product.** De beste sites (Chun, SAINT-JEAN, Van Stapele, Canela) verkopen sfeer en interieur. Adres, tijden en route zijn altijd binnen één klik of in beeld.
2. **Eén serif plus één sans** is de norm bij de premiumsites (GT Alpina + Walter Neue, Instrument + DM, Crimson + Poppins). SAINT-JEAN laat zien dat zelfs Helvetica-only luxe kan voelen met één accentkleur.
3. **Een monochrome UI, met kleur uit de fotografie.** Chun en SAINT-JEAN gebruiken in de UI vrijwel alleen tekstkleur en één accent.
4. **Kleine kapitalen-labels en kickers** (Canela, GAIL's, Kitsuné, Aesop) geven een magazine-gevoel.
5. **Live openingsstatus** (Joe, Pat's) en routeknoppen per vestiging zijn de concrete conversie-elementen.
6. **Te vermijden:**
   - Gestapelde zwevende elementen en popups (Koekemannetje, Glossier, Rhode).
   - Grote cookiebanners.
   - Kapotte embeds (Scandinavian Embassy).
   - Lange onepagers zonder ritme (Fabel).

---

## Vertaling naar Milly's — designprincipes

1. **Typografische hero, geen stockfoto** *(Chun)*
   - Open met "Milly's" groot en dun in de serif van het logo, in espresso #41240F op cream #E3D8CD.
   - Daaronder één serif-zin over wat Milly's is, en een klein label "Keep scrolling".
   - Eén idee per viewport.
2. **Monochrome UI, warme fotografie** *(Chun / SAINT-JEAN)*
   - UI-kleur: alleen cream-achtergrond, espresso voor tekst, taupe #A08873 voor secundaire tekst.
   - Dusty rose #BD9B96 is het énige accent: één band, de nieuwsbrief, de hover-staat. Gebruik het zoals SAINT-JEAN zijn blauw inzet, niet overal.
3. **Eén serif plus één sans, extreme schaalcontrasten** *(Chun / Lourens)*
   - Een dunne display-serif (in lijn met het logo) voor koppen en zinnen.
   - Een strakke grotesk in kleine kapitalen met ruime letterspacing voor labels, navigatie en prijzen.
   - Combineer gigantische koppen met 11–12px-labels. Geen derde font.
4. **De plek verkopen: een "Bezoek Milly's"-sectie als hart van de site** *(Chun / SAINT-JEAN)*
   - Interieurfoto's in staand formaat, met adres, openingstijden en een link "(Route)" klein in de hoeken.
   - Een aparte pagina "Visit" met een hero-foto van de zaak en een korte tekst over het pand in Sneek.
5. **Live open/dicht-status overal** *(Joe & The Juice / Pat's)*
   - "Nu open · tot 17:00" met een kleine stip in header en hero.
   - Op mobiel een vaste mini-balk onderaan met "Route" en "Menu" (het principe van Pizza Beppe, maar zonder overlays te stapelen).
6. **Menu als editorial pagina, niet als PDF** *(Fabel / Canela / SAINT-JEAN)*
   - Categorieën met serif-koppen en items met korte beschrijving en prijs in kleine kapitalen.
   - Eventueel NL met een cursieve EN-regel (handig voor toeristen in Friesland).
   - Een paar items als grote bovenaanzicht-foto op een tegelrij zonder tussenruimte (SAINT-JEAN-stijl).
7. **Signatuur-micro-interactie: hover-reveals** *(Chun)*
   - Kernwoorden ("espresso", "lunch", "Sneek") krijgen een stippel-onderstreping in dusty rose. Bij hover verschijnt een kleine foto of illustratie.
   - Op touch wordt dat een tap-toggle of een statische thumbnail. Dit is goedkoop te bouwen en memorabel.
8. **Haakjes- en kicker-taal als grafisch systeem** *(Chun / Canela / Kitsuné)*
   - CTA's als tekstlinks tussen haakjes of met een pijl: "(Bekijk menu)", "Route →".
   - Kicker-labels boven koppen ("ESPRESSO & LUNCHBAR — SNEEK").
   - Weinig gevulde knoppen: hoogstens één omkaderde knop rechtsboven ("MENU"), zoals bij Chun.
9. **Fotografie als modecampagne** *(Blank Street / SAINT-JEAN / Lourens)*
   - Daglicht, natuurlijke materialen, mensen met een kop in de hand, de gevel en de deuropening als beeldmerk (Lourens).
   - Kleurgrading richting nude en taupe, zodat de foto's in het palet vallen. Geen vrijstaande stock-food.
10. **Ruimte en ritme** *(Chun / Aesop)*
    - Ruime marges, maximaal één gecentreerde kolom voor tekst en asymmetrische plaatsing van kleine info in de hoeken.
    - Op mobiel één kolom zonder zwevende elementen, met 16px gutters.
11. **Rustige, kleine footer** *(Chun / SAINT-JEAN)*
    - Adres, tijden, Instagram/TikTok, "Werken bij" en contact, in kleine kapitalen.
    - Een optionele nieuwsbrief als band in dusty rose. Geen popups.
    - Een cookiemelding klein en onderaan, zonder de pagina te blokkeren.
12. **Merkverhaal kort en menselijk** *(BunBun / Van Stapele)*
    - Eén alinea over wie Milly is en waarom Sneek, in de toon van een tijdschriftintro.
    - Seizoensitems als "drop" brengen ("Winter bij Milly's"), net als Blank Street en Koekemannetje, met een eigen kleine beeldserie.
