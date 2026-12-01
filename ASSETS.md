# Assets — Milly’s

## 1. Huisstijl (origineel, door opdrachtgever aangeleverd)

Bronbestanden (kopie in `_source/`, origineel in `~/Downloads/`):

| Bestand | Inhoud |
|---|---|
| `logo_final.pdf` | Illustrator-export, 2 pagina’s. P1: woordmerk “millys” + onderschrift “espresso & lunchbar” op cream. P2: zes kleurvarianten (cream, nude, taupe, dusty rose, espresso, soft black). Ingesloten font: **Qariga-Regular** (TrueType subset). |
| `brandmerk.pdf` | Los beeldmerk: de “m” met lus, plus een losse lus (∞). |

**Extractie**: de vectorpaden zijn met PyMuPDF 1-op-1 uit de PDF’s gelezen en als schone SVG weggeschreven (geen hertekening, geen font-vervanging, geen AI). Visueel gecontroleerd tegen de PDF-render.

| Bestand | Toelichting |
|---|---|
| `public/brand/logo-dark.svg` | Logo, soft black `#231F20` (zoals origineel) |
| `public/brand/logo-light.svg` | Logo, cream `#E3D8CD` (zoals in de donkere PDF-varianten) |
| `public/brand/logo-brown.svg` | Logo, espresso `#41240F` |
| `public/brand/brandmark-{dark,light,brown}.svg` | Beeldmerk “m” met lus |
| `public/brand/favicon.svg` | Beeldmerk cream op espresso, afgeronde tegel |
| `public/brand/flourish.svg` | Losse lus (∞) uit brandmerk.pdf |
| `public/brand/wordmark.svg` | Alleen “millys”, zonder onderschrift |
| `src/assets/brand/*.svg` | Dezelfde paden met `currentColor`, inline gebruikt zodat kleur via CSS volgt |
| `public/favicon.png`, `public/apple-touch-icon.png` | PNG-varianten van favicon.svg |
| `public/og-image.jpg` | Social share-beeld (1200×630), gemaakt met origineel logo + conceptfoto |

Let op: het woordmerk is **“millys”** zonder apostrof; in lopende tekst gebruikt de site “Milly’s”.

## 2. Fotografie — ALLEMAAL CONCEPTBEELDEN

> ⚠️ Geen enkele foto op de site is een foto van Milly’s. Het interieur, de gerechten en de drankjes zijn sfeerbeelden voor de demo en moeten vóór livegang worden vervangen door eigen fotografie.

**Bewerking**: alle beelden zijn lokaal gedownload en met één consistente “Milly’s film grade” bewerkt (minder verzadiging, opgetilde zwarten richting espresso, warmere highlights richting cream, lichte grain), daarna geëxporteerd als WebP in 480/800/1200/1600px (`public/images/<naam>-<breedte>.webp`, metadata in `src/data/images.json`). Daarbovenop legt de site één subtiele SVG-filmgrain over de hele pagina. Geen externe image-URL’s.

### Unsplash (Unsplash License — vrij commercieel te gebruiken, geen naamsvermelding verplicht)

Bron-URL: `https://images.unsplash.com/photo-<id>`

| Naam in project | Unsplash photo-id | Gebruik |
|---|---|---|
| `hero-iced-latte` | `1517701604599-bb29b565090c` | Homepage hero |
| `hero-pour` | `1541167760496-1628856ab772` | Homepage hero |
| `intro-espresso` | `1559496417-e7f25cb247f3` | Intro |
| `cat-coffee` | `1485808191679-5f86510681a2` | Productcategorieën / menu |
| `cat-lunch` | `1541519227354-08fa5d50c44d` | Productcategorieën / menu |
| `cat-sweet` | `1515823662972-da6a2e4d3002` | Productcategorieën / menu |
| `signature-iced` | `1461023058943-07fcbe16d735` | Signature spotlight |
| `life-table` | `1534778101976-62847782c213` | Lifestyle-sectie |
| `life-cheers` | `1495474472287-4d71bcdd2085` | Lifestyle-sectie |
| `m-window` | `1445116572660-236099ec97a0` | Moments-galerij |
| `m-lattes` | `1509042239860-f550ce710b93` | Moments-galerij |
| `m-cinnamon` | `1509365465985-25d11c17e812` | Moments-galerij |
| `m-leaves` | `1494314671902-399b18174975` | Moments-galerij |
| `m-topdown` | `1572442388796-11668a67e53d` | Moments-galerij |
| `m-street` | `1559925393-8be0ec4767c8` | Moments-galerij |
| `m-cookies` | `1499636136210-6f4ee915583e` | Moments-galerij |
| `menu-matcha` | `1515823064-d6e0c04616a7` | Menukaart |
| `menu-croissant` | `1555507036-ab1f4038808a` | Menukaart |
| `menu-avocado` | `1588137378633-dea1336ce1e2` | Menukaart |
| `menu-cookies` | `1558961363-fa8fdf82db35` | Menukaart |
| `menu-eggtoast` | `1525351484163-7529414344d8` | Menukaart |
| `about-interior` | `1554118811-1e0d58224f24` | Over Milly’s / bezoek |
| `about-pourover` | `1442512595331-e89e73853f31` | Over Milly’s / bezoek |
| `about-flatlay` | `1511920170033-f8396924c348` | Over Milly’s / bezoek |

Uitgesloten: Unsplash+-beelden (andere licentie) zijn niet gebruikt.

### Wikimedia Commons (naamsvermelding verplicht)

| Naam | Bron | Licentie | Maker |
|---|---|---|---|
| `sneek-waterpoort` | [File:Sneek, de Waterpoort foto4 2011-04-25 17.27.JPG](https://commons.wikimedia.org/wiki/File:Sneek,_de_Waterpoort_foto4_2011-04-25_17.27.JPG) | CC BY-SA 3.0 | Michielverbeek |

De naamsvermelding staat in het onderschrift van de foto op de homepage. De bewerkte versie (kleurcorrectie) valt onder dezelfde licentie (CC BY-SA 3.0). Op de bezoekpagina-header staat dezelfde foto; de credit staat op de homepage — voeg bij productie ook een credit toe in de footer of op `/bezoek` als de foto daar blijft.

## 3. Fonts

| Font | Licentie | Levering |
|---|---|---|
| Cormorant Garamond Variable (+ italic) | SIL Open Font License | `@fontsource-variable/cormorant-garamond`, self-hosted (gebundeld door Astro) |
| Manrope Variable | SIL Open Font License | `@fontsource-variable/manrope`, self-hosted |
| Qariga Regular (logo) | **onbekend** | Niet als webfont gebruikt; alleen als vectorpaden in het logo |

## 4. Niet gebruikt / bewust weggelaten

- Higgsfield-beeldgeneratie: onvoldoende credits (4,11) voor een complete set; niet aangesproken.
- Geen beelden van concurrenten of referentiesites.
- Geen branded mock-ups (bekers, tassen): er was geen geschikte rechtenvrije mock-up-fotografie beschikbaar die netjes met het originele logo te combineren was. Zie CONTENT-TODO.
