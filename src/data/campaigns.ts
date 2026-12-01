/**
 * Signature spotlight / campagnes.
 * Eén object = één uitgelicht product of campagne op de homepage.
 * Vervang dit door het echte signature product zodra Milly's dat heeft bepaald.
 */
import type { Localized } from './menu';

export interface Campaign {
  id: string;
  /** true = duidelijk gemarkeerd als conceptproduct */
  concept: boolean;
  eyebrow: Localized;
  /** Kop in regels; *woord* wordt cursief */
  headline: Record<'nl' | 'en', string[]>;
  productName: Localized;
  description: Localized;
  notes: Record<'nl' | 'en', string[]>;
  image: string;
  imageAlt: Localized;
  /** Menucategorie waarnaar gelinkt wordt */
  menuAnchor: string;
}

export const signature: Campaign = {
  id: 'millys-iced-latte',
  concept: true,
  eyebrow: { nl: 'Signature — N° 01', en: 'Signature — N° 01' },
  headline: {
    nl: ['Zoals altijd,', '*maar dan beter.*'],
    en: ['Your usual,', '*but better.*'],
  },
  productName: { nl: "The Milly's iced latte", en: "The Milly's iced latte" },
  description: {
    nl: 'Dubbele espresso, koude melk en een wolkje vanille. Het soort drankje waar je je dag omheen plant.',
    en: 'Double espresso, cold milk and a cloud of vanilla. The kind of drink you plan your day around.',
  },
  notes: {
    nl: ['Dubbele espresso', 'Koude melk', 'Vanille'],
    en: ['Double espresso', 'Cold milk', 'Vanilla'],
  },
  image: 'signature-iced',
  imageAlt: { nl: 'Iced latte in een hoog glas', en: 'Iced latte in a tall glass' },
  menuAnchor: 'iced',
};
