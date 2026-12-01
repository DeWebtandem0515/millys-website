/**
 * Taalinstellingen.
 * Nederlands is de standaardtaal (geen prefix): /, /menu, /over-millys, /bezoek
 * Engels staat onder /en: /en, /en/menu, /en/about, /en/visit
 */
export const languages = {
  nl: { label: 'Nederlands', short: 'NL', htmlLang: 'nl-NL', ogLocale: 'nl_NL' },
  en: { label: 'English', short: 'EN', htmlLang: 'en-GB', ogLocale: 'en_GB' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'nl';
export const langs = Object.keys(languages) as Lang[];

export type RouteKey = 'home' | 'menu' | 'about' | 'visit';

export const routes: Record<RouteKey, Record<Lang, string>> = {
  home: { nl: '/', en: '/en/' },
  menu: { nl: '/menu/', en: '/en/menu/' },
  about: { nl: '/over-millys/', en: '/en/about/' },
  visit: { nl: '/bezoek/', en: '/en/visit/' },
};

/** Prefix voor hosting op een subpad (bv. GitHub Pages: /millys-website/) */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Pad naar een bestand in public/, inclusief eventueel base-subpad */
export const asset = (p: string) => `${BASE}${p.startsWith('/') ? p : '/' + p}`;

export const path = (key: RouteKey, lang: Lang) => asset(routes[key][lang]);
