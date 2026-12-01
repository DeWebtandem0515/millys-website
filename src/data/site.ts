/**
 * Centrale bedrijfsgegevens van Milly's.
 *
 * Alles wat `null` is, is nog NIET bevestigd door Milly's en wordt op de website
 * daarom niet getoond (of vervangen door een nette “volgt”-melding).
 * Vul de gegevens hier in zodra ze bekend zijn — de hele site past zich automatisch aan:
 *  - adres → routeknop, Google Maps-link en structured data (CafeOrCoffeeShop) worden actief
 *  - instagram → Instagram-links in header, footer en de “moments”-sectie verschijnen
 *  - openingstijden → zie src/data/opening-hours.ts
 */
export type SiteMode = 'demo' | 'production';

export interface Address {
  street: string;
  postalCode: string;
  city: string;
  /** Optioneel: eigen Maps-link. Anders wordt er een Google Maps-zoeklink gegenereerd. */
  mapsUrl?: string;
}

export const site = {
  name: "Milly's",
  legalName: "Milly's",
  descriptor: { nl: 'Espresso & lunchbar', en: 'Espresso & lunch bar' },
  city: 'Sneek',
  region: 'Friesland',
  country: 'NL',

  /**
   * 'demo' = conceptversie voor het verkoopgesprek:
   *   noindex, zichtbare conceptlabels, geen structured data.
   * 'production' = pas na goedkeuring van alle content door Milly's.
   */
  mode: 'demo' as SiteMode,

  /** Tijdelijke URL. Canonicals worden pas gezet als domainConfirmed true is. */
  url: 'https://millys-sneek.netlify.app',
  domainConfirmed: false,

  address: null as Address | null,
  email: null as string | null,
  phone: null as string | null,
  instagram: null as { handle: string; url: string } | null,
  openingDate: null as string | null, // ISO-datum, bv. '2027-03-14'

  credit: { name: 'De Webtandem', url: null as string | null },
} as const;

export const isDemo = site.mode === 'demo';

export function mapsLink(address: Address): string {
  if (address.mapsUrl) return address.mapsUrl;
  const q = encodeURIComponent(`Milly's, ${address.street}, ${address.postalCode} ${address.city}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
