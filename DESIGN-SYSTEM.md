# Milly’s — Design system

> Art direction: **Amsterdam hotspot culture meets Parisian café elegance.**
> Een editorial lifestylemagazine dat toevallig koffie schenkt.

Alle tokens staan in [`src/styles/tokens.css`](src/styles/tokens.css). Typografieklassen in [`src/styles/typography.css`](src/styles/typography.css), basis en animatie in [`src/styles/global.css`](src/styles/global.css).

## 1. Kleur

Exact overgenomen uit `logo_final.pdf` (pagina 2, zes varianten). De waarden in de briefing waren goede benaderingen; de PDF wijkt op drie kleuren 1 punt af.

| Token | Hex | Bron (PDF) | Gebruik |
|---|---|---|---|
| `--color-cream` | `#E3D8CD` | ✔ | Hoofdachtergrond (~50%) |
| `--color-nude` | `#D4B8A8` | briefing: #D3B8A7 | Bezoeksectie, eigenaressesectie |
| `--color-taupe` | `#A08873` | briefing: #A08872 | Decoratief (cijfers, lijnen) — **niet** voor kleine tekst |
| `--color-dusty-rose` | `#BD9B96` | briefing: #BD9A96 | Signature, spotlight, accenten (~10%) |
| `--color-espresso` | `#41240F` | ✔ (briefing: #41230F) | Tekst, knoppen, donkere secties, footer |
| `--color-soft-black` | `#231F20` | ✔ (logo-zwart) | CTA-band, contrast |

Afgeleide tinten (alleen lichter/donkerder van dezelfde kleuren): `--color-paper #ECE4DC`, `--color-espresso-deep #2E190A`, `--color-rose-soft #CDB0AB`, `--color-taupe-text #6B5643`.

**Contrast**
- Espresso op cream: ±12:1 ✔
- Soft black op dusty rose: ±6,5:1 ✔ (daarom gebruikt de roze sectie soft black i.p.v. cream voor tekst)
- Cream op espresso: ±12:1 ✔
- Taupe (#A08873) op cream haalt AA niet → voor kleine gedempte tekst `--color-taupe-text` (≈5:1).

**Sectieritme (homepage)**: cream → espresso-strip → cream → paper → rose → espresso → cream → nude → espresso-footer. Nooit twee keer dezelfde achtergrond achter elkaar.

Surfaces: `.surface-cream | -paper | -nude | -rose | -espresso | -black`. Elke surface zet zelf `--fg-muted`, `--line` en `--focus`, zodat componenten op elke achtergrond correct blijven.

## 2. Typografie

| Rol | Font | Gewicht |
|---|---|---|
| Koppen | Cormorant Garamond Variable | 300–400 |
| Editorial accenten | Cormorant Garamond Italic | 300 |
| Body | Manrope Variable | 400 |
| Navigatie / knoppen | Manrope | 500 |
| Labels | Manrope, uppercase, `letter-spacing: .2em` | 600 |

Het logo zelf gebruikt **Qariga Regular** (ingesloten in `logo_final.pdf`). Er is geen bevestigde webfontlicentie, daarom is het logo als vectorpad geëxtraheerd en gebruikt de site Cormorant Garamond (OFL, self-hosted via Fontsource — geen Google-request).

**Schaal** (vloeiend via `clamp()`):

| Klasse | Mobiel → desktop |
|---|---|
| `.t-hero` | 56 → 156px |
| `.t-display` | 42 → 100px |
| `.t-h2` | 37 → 76px |
| `.t-h3` | 28 → 48px |
| `.t-h4` | 22 → 30px |
| body | 15 → 17px |
| `.t-nav` | 13,5px |
| `.t-label` | 11,5px |

**Koppen schrijven**: de `<Heading lines={[...]}>`-component krijgt regels als array — regelafbrekingen zijn dus altijd bewust. `*woord*` wordt cursief. Tweede regel springt vaak in (`padding-left`), zoals in een magazine.

## 3. Vormtaal

- **De boog** (`--radius-arch`, `shape="arch"`): afgeleid van de bogen in de “m” van het beeldmerk. Gebruikt voor detailbeelden, signature-product en portretplaatsing. Max. 1–2 per scherm.
- **Rechte hoeken** voor alle andere beelden en knoppen (`--radius-s: 2px`). Geen afgeronde cards, geen schaduwen (behalve een “passe-partout”-rand in de achtergrondkleur bij overlappende beelden).
- **Hairlines** (`1px`, `--line`) als structuur: menu-items, info-rijen, footer.
- **De lus (∞)** uit `brandmerk.pdf` als separator in de merkstrip, voor labels en in quotes.
- **Het beeldmerk (m)** als signatuur: intro, footer, mobiel menu, stempel, CTA.
- **Stempel**: cirkeltekst + beeldmerk; draait alleen mee met scrollen (geen constante rotatie).

## 4. Layout & grid

- 12 kolommen, `--grid-gap` 16→32px, `--gutter` 20→48px, `--container` 1560px.
- Bewust breken: beelden die tot de paginarand lopen (lifestyle, bezoek), overlappende detailbeelden, koppen die over beelden heen lopen (signature).
- Verticale ritmes: `--space-xl` (48→88px), `--space-2xl` (72→144px), `--space-3xl` (96→208px).
- Mobiel: geen gestapelde cards — horizontale scroll-snap voor categorieën en de moments-galerij, beelden die naar de rand bloeden, vaste actiebalk (Menu / Bezoek).

## 5. Componenten

| Component | Varianten |
|---|---|
| `Button` | `primary` (espresso, rose fill-hover), `secondary` (rand), `light` (op donker) |
| `TextLink` | onderlijn die “doorloopt” bij hover + minimalistische pijl; extern → diagonale pijl |
| `Label` | uppercase label, optioneel met lus |
| `Heading` | regel-voor-regel reveal |
| `Media` | `ratio`, `shape` (rect/arch), `parallax`, `focal`, `caption` |
| `PageHeader`, `CtaBand` | subpagina-opbouw |

## 6. Beweging

| Token | Waarde |
|---|---|
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` |
| `--dur-fast / base / slow / reveal` | 220 / 480 / 1100 / 1300 ms |

- Koppen: regel-voor-regel omhoog (110ms stagger).
- Beelden: clip-path reveal van onder naar boven + subtiele scale 1.14 → 1.
- Parallax: max. ±7% binnen het beeldkader; collage-tegels “driften” 15–60px.
- Marquee: 48s, pauzeert bij hover.
- **Alles** staat achter `html.motion`, dat alleen wordt gezet als JS draait én `prefers-reduced-motion` niet actief is. Zonder JS of met reduced motion is alle content direct zichtbaar.
- Geen libraries: ~3 kB eigen TypeScript.

## 7. Breakpoints

Eén hoofdbreekpunt op **900px** (desktop-grid ↔ mobiele compositie), plus een finetuning tussen 900–1100px en < 480px. Getest op 320, 375, 390, 430, 768, 1024, 1280, 1440 en 1920px.

## 8. Beeldverhoudingen

`3/4` (portret), `4/5` (editorial), `2/3` (tall), `3/2` (liggend), boog = portret met halve cirkel bovenaan.
