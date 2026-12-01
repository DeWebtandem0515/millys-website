# Content-TODO — op te vragen bij Milly’s

Alles hieronder is in de demo bewust **leeg gelaten of als concept gemarkeerd**. Er is niets verzonnen: geen adres, openingstijden, prijzen, allergenen, reviews, Instagram-account of persoonlijk verhaal.

Waar vul je het in? Bijna alles staat centraal in `src/data/` — de site past zich automatisch aan.

## Bedrijfsgegevens → `src/data/site.ts`

- [ ] **Adres** (straat, postcode, plaats) → activeert routeknop, Google Maps-link, mobiele “Plan je route”-knop en structured data (`CafeOrCoffeeShop`)
- [ ] **Openingsdatum** (`openingDate`)
- [ ] **Telefoonnummer**
- [ ] **E-mailadres**
- [ ] **Instagram-account** (handle + URL) → verschijnt in header, footer, mobiel menu en de “moments”-sectie (“Follow the good stuff”)
- [ ] **Definitief domein** → `url` + `domainConfirmed: true` (canonicals), `site` in `astro.config.mjs`
- [ ] **Link naar De Webtandem** (`credit.url`) — optioneel

## Openingstijden → `src/data/opening-hours.ts`

- [ ] Openingstijden per dag (incl. schema.org-notatie, voorbeeld staat in het bestand)
- [ ] Afwijkende tijden / feestdagen (beleid)

## Menukaart → `src/data/menu.ts`

- [ ] **Definitief assortiment** — huidige producten zijn demonstratie-items uit de briefing
- [ ] **Definitieve categorieën** (nu: Coffee, Iced, Matcha & specials, Lunch, Something sweet)
- [ ] **Productbeschrijvingen** (huidige teksten zijn concept)
- [ ] **Prijzen** (nu `null` → “prijs volgt”)
- [ ] **Allergenen per product** (14 EU-allergenen; datastructuur staat klaar)
- [ ] **Dieetkenmerken** (vegetarisch, vegan, plantaardige melk mogelijk, …)
- [ ] **Beschikbaarheid** (hele dag / ontbijt / lunch / tijdelijk)
- [ ] **Signature products** — welke 1–3 producten worden het gezicht van Milly’s?
- [ ] **Seizoensspecials**
- [ ] Zet `menuIsConcept` op `false` zodra het menu definitief is

## Signature spotlight → `src/data/campaigns.ts`

- [ ] Het échte signature product (naam, beschrijving, ingrediënten) + een uitgesneden productfoto
- [ ] Zet `concept: false`

## Over Milly’s → `src/i18n/ui.ts` (`about`)

- [ ] **Het persoonlijke verhaal** van de eigenaresse — wie ze is, waarom Milly’s, waarom Sneek (in haar eigen woorden)
- [ ] **Portretfoto eigenaresse** (vervangt de gestippelde placeholder)
- [ ] Goedkeuring van de drie merkprincipes (“Koffie als ritueel”, “Lunch om te delen”, “Een plek om naartoe te gaan”)
- [ ] Mag de naam van de eigenaresse genoemd worden?

## Bezoeken → `src/i18n/ui.ts` (`visit`)

- [ ] Bereikbaarheid (lopen, fiets, OV, boot?)
- [ ] Parkeren (dichtstbijzijnde garage / blauwe zone)
- [ ] **Reserveringsbeleid** (wel/niet, groepen, hoe?)
- [ ] Takeaway (ja/nee, herbruikbare bekers?)
- [ ] Toegankelijkheid (rolstoel, toilet, honden welkom?)

## Fotografie → zie `ASSETS.md`

- [ ] **Eigen fotoshoot** (prioriteit!): interieur, gevel, bar/espressomachine, signature drinks, lunchgerechten, zoetigheden, handen + kopjes, lifestylemomenten
- [ ] Gevelfoto in Sneek (vervangt Waterpoort-foto op bezoek-pagina, of combineer)
- [ ] Uitgesneden productfoto (transparant) voor de signature spotlight
- [ ] Branded details: koffiebekers, takeaway bags, servetten, menukaarten, stickers → voor de moments-galerij
- [ ] Toestemming van mensen die herkenbaar op foto’s staan

## Huisstijl

- [ ] **Qariga Regular — webfontlicentie?** Zo ja: fontbestanden (WOFF2) aanleveren; kan dan voor accentkoppen worden ingezet. Zo nee: Cormorant Garamond blijft.
- [ ] Bevestiging definitieve huisstijlkleuren (de site gebruikt exact de waarden uit `logo_final.pdf`)
- [ ] Eventuele verpakkingsontwerpen (bekers, tassen, stickers)
- [ ] Is “millys” zonder apostrof in het logo bewust? (De site schrijft in tekst “Milly’s”.)

## Tekst & taal

- [ ] Goedkeuring Nederlandse en Engelse teksten (beide talen staan in `src/i18n/ui.ts`)
- [ ] Voorkeur: Engelse merkzinnen óók in de Nederlandse versie (zoals in de briefing), of volledig Nederlands (huidige NL-versie)?

## Juridisch / livegang

- [ ] Privacyverklaring (alleen nodig zodra er formulieren, analytics of een nieuwsbrief bijkomen — nu verzamelt de site niets)
- [ ] KvK-nummer / bedrijfsgegevens in footer (optioneel)
- [ ] Bij livegang: `mode: 'production'` in `site.ts`, `X-Robots-Tag` uit `netlify.toml`, `public/robots.txt` vervangen (instructie staat in het bestand)
