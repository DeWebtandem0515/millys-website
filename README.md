# Milly’s — espresso & lunchbar, Sneek

Conceptwebsite voor Milly’s, gemaakt door **De Webtandem** als voorbeeld voor het verkoopgesprek.
Tweetalig: **Nederlands** (standaard) en **Engels**, met een NL/EN-schakelaar in de header, het mobiele menu en de footer.

> ⚠️ **Demo-modus.** Foto’s, menu en signature product zijn conceptcontent. De site staat op `noindex`. Zie [`CONTENT-TODO.md`](CONTENT-TODO.md) voor alles wat nog bij Milly’s moet worden opgevraagd.

## Snel starten

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # statische site in dist/
npm run preview    # bekijk de productiebuild
npm run check      # TypeScript/Astro-typecheck
```

Vereist Node 22+. (`npm run check` zet `--experimental-require-module` aan i.v.m. een ESM-compatibiliteitsissue in `@astrojs/check` op Node 22.11; op Node ≥ 22.12 is dat niet meer nodig.)

## Pagina’s

| NL | EN | Inhoud |
|---|---|---|
| `/` | `/en/` | Homepage: hero, merkstrip, intro, categorieën, signature spotlight, lifestyle, moments-galerij, bezoek |
| `/menu/` | `/en/menu/` | HTML-menukaart met sticky categorienavigatie + scrollspy |
| `/over-millys/` | `/en/about/` | Merkverhaal, principes, plek voor het verhaal van de eigenaresse |
| `/bezoek/` | `/en/visit/` | Coming soon, praktische info (alles “volgt” tot bevestigd) |
| `/404` | | Foutpagina |

## Stack

- **Astro 5** (statisch, TypeScript strict) — geen client-framework, geen hydration
- Eigen CSS met design tokens (geen Tailwind) — zie [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md)
- Animaties: ~3 kB eigen TypeScript (IntersectionObserver + rAF), geen animatielibrary; respecteert `prefers-reduced-motion`
- Fonts: Cormorant Garamond + Manrope, self-hosted via Fontsource (OFL), vooraf geladen
- `@astrojs/sitemap` voor de sitemap

## Structuur

```text
src/
  components/
    brand/     Logo, Brandmark, Flourish, BrandStrip, Stamp   (originele vectoren uit de PDF’s)
    home/      Hero, Introduction, ProductCategories, SignatureSpotlight, LifestyleEditorial, MomentsGallery, VisitSection
    layout/    Header (+ mobiel menu), Footer, LangSwitch, MobileBar, ConceptBadge
    menu/      MenuNavigation, MenuCategory, MenuItem, MenuSpotlight
    pages/     HomePage, MenuPage, AboutPage, VisitPage        (één view per pagina, gedeeld door NL en EN)
    ui/        Heading, Media, Img, Button, TextLink, Label, Arrow, PageHeader, CtaBand
  data/
    site.ts            ← bedrijfsgegevens (adres, Instagram, e-mail…) + demo/productie-modus
    opening-hours.ts   ← openingstijden
    menu.ts            ← volledige menukaart (CMS-klaar datamodel)
    campaigns.ts       ← signature spotlight
    navigation.ts      ← navigatie
    images.json        ← metadata van de geoptimaliseerde beelden
  i18n/
    config.ts          ← talen + vertaalde routes
    ui.ts              ← ALLE teksten, NL en EN
  layouts/BaseLayout.astro   ← SEO, hreflang, OG, structured data
  pages/                     ← dunne routebestanden (NL in root, EN in /en)
  scripts/site.ts            ← alle interactie
  styles/                    ← tokens.css, typography.css, global.css
public/
  brand/   logo-*.svg, brandmark-*.svg, favicon.svg, flourish.svg
  images/  WebP in 480/800/1200/1600px
_source/   kopie van de aangeleverde logo_final.pdf en brandmerk.pdf
```

## Content beheren

Alles is gecentraliseerd; geen gedupliceerde gegevens in componenten.

- **Teksten** → `src/i18n/ui.ts`. Koppen zijn arrays van regels; `*woord*` wordt cursief.
- **Bedrijfsgegevens** → `src/data/site.ts`. Zodra `address` is ingevuld verschijnen automatisch: routeknoppen, Maps-links, adres in footer, mobiele “Plan je route”, en (in productiemodus) `CafeOrCoffeeShop` structured data. Idem voor `instagram`, `email`, `phone`.
- **Menu** → `src/data/menu.ts`. Per item: naam, beschrijving, prijs, categorie, foto, allergenen, dieet, beschikbaarheid, signature, seizoen. Het datamodel is plat en 1-op-1 te koppelen aan **CMStandem**.
- **Nieuwe foto’s** → bewerk met dezelfde grade en exporteer naar `public/images/<naam>-<breedte>.webp`, voeg toe aan `images.json` (zie `ASSETS.md`).

## Demo → productie

1. `src/data/site.ts`: `mode: 'production'`, `url` + `domainConfirmed: true`
2. `astro.config.mjs`: `site` op het definitieve domein
3. `netlify.toml`: verwijder de `X-Robots-Tag`-header
4. `public/robots.txt`: vervangen (instructie staat in het bestand)
5. `src/data/menu.ts`: `menuIsConcept = false`; `src/data/campaigns.ts`: `concept: false`

## Online bekijken — GitHub Pages

Elke push naar `main` bouwt en publiceert de site automatisch via `.github/workflows/pages.yml`:
**https://dewebtandem0515.github.io/millys-website/**
De workflow zet `SITE_URL` en `BASE_PATH` (subpad `/millys-website`); lokaal en op Netlify draait de site gewoon op de root.

## Netlify

`netlify.toml` staat klaar: build `npm run build`, publish `dist`, Node 22, cache-headers voor `/images` en `/_astro`, en in demo-modus `noindex`. Geen environment variables nodig, geen externe API’s.
Nog niet aan Netlify gekoppeld (Netlify-login op de ontwikkelmachine was verlopen).

## Kwaliteit (gemeten, 1 december 2026, lokaal)

- `astro check`: 0 errors, 0 warnings
- Geen horizontale overflow en geen console-errors op alle 8 pagina’s × 9 breedtes (320–1920px)
- Lighthouse (productiebuild):
  - Desktop: performance 99–100, accessibility 100, best practices 100
  - Mobiel: accessibility 100, best practices 100, CLS 0, LCP 2,1–2,4 s; performance 71–97 — sterk wisselend doordat de testmachine zwaar belast was (load average ~57). Opnieuw meten op een rustige machine of via PageSpeed Insights na deploy.
  - SEO 66: **verwacht** — veroorzaakt door de bewuste `noindex` in demo-modus
- Mobiel menu: focus-trap, Esc sluit, focus terug naar knop, `aria-expanded` correct

## Documentatie

- [`DESIGN-RESEARCH.md`](DESIGN-RESEARCH.md) — analyse van de referentiesites
- [`DESIGN-SYSTEM.md`](DESIGN-SYSTEM.md) — kleuren, typografie, vormtaal, beweging
- [`ASSETS.md`](ASSETS.md) — herkomst en licenties van logo’s, foto’s en fonts
- [`CONTENT-TODO.md`](CONTENT-TODO.md) — op te vragen bij Milly’s
