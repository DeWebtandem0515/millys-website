import type { Lang, RouteKey } from '../i18n/config';

export interface NavItem {
  key: RouteKey;
  label: Record<Lang, string>;
}

/** Hoofdnavigatie — links (desktop) */
export const navPrimary: NavItem[] = [
  { key: 'menu', label: { nl: 'Menu', en: 'Menu' } },
  { key: 'about', label: { nl: 'Over Milly’s', en: 'About Milly’s' } },
];

/** Hoofdnavigatie — rechts (desktop) */
export const navSecondary: NavItem[] = [{ key: 'visit', label: { nl: 'Bezoek ons', en: 'Visit us' } }];

/** Volgorde in het mobiele menu en de footer */
export const navAll: NavItem[] = [
  { key: 'home', label: { nl: 'Home', en: 'Home' } },
  ...navPrimary,
  ...navSecondary,
];
