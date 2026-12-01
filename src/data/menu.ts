/**
 * De menukaart van Milly's — één centrale bron.
 *
 * ⚠️ DEMONSTRATIECONTENT. Niets hieronder is bevestigd door Milly's:
 *    producten, beschrijvingen en categorieën zijn conceptvoorstellen.
 *    Prijzen, allergenen en dieetkenmerken zijn bewust leeg gelaten (null / []).
 *
 * De structuur is CMS-klaar: elk item is een plat object dat 1-op-1 te mappen is
 * op een collectie in CMStandem (of een ander headless CMS).
 */
import type { Lang } from '../i18n/config';

export type Localized = Record<Lang, string>;

/** De 14 wettelijk verplichte EU-allergenen */
export type Allergen =
  | 'gluten' | 'schaaldieren' | 'ei' | 'vis' | 'pinda' | 'soja' | 'melk'
  | 'noten' | 'selderij' | 'mosterd' | 'sesam' | 'sulfiet' | 'lupine' | 'weekdieren';

export type Diet = 'vegetarisch' | 'vegan' | 'glutenvrij-mogelijk' | 'plantaardige-melk-mogelijk';

export type Availability = 'always' | 'morning' | 'lunch' | 'limited' | 'sold-out';

export interface MenuItem {
  id: string;
  category: CategoryId;
  name: Localized;
  description: Localized;
  /** Prijs in euro's, of null zolang niet bekend */
  price: number | null;
  /** Naam van een afbeelding uit public/images (zie src/data/images.json) */
  image?: string;
  allergens: Allergen[];
  diet: Diet[];
  availability: Availability;
  signature?: boolean;
  seasonal?: boolean;
}

export type CategoryId = 'coffee' | 'iced' | 'specials' | 'lunch' | 'sweet';

export interface MenuCategory {
  id: CategoryId;
  name: Localized;
  intro: Localized;
  /** Editorial beeld naast de categorie */
  image: string;
  imageAlt: Localized;
}

export const menuIsConcept = true;

export const categories: MenuCategory[] = [
  {
    id: 'coffee',
    name: { nl: 'Coffee', en: 'Coffee' },
    intro: {
      nl: 'De klassiekers, met aandacht gezet. Voor onderweg of aan tafel.',
      en: 'The classics, made with care. To go, or to stay.',
    },
    image: 'cat-coffee',
    imageAlt: { nl: 'Cappuccino in een lichtblauw kopje op schotel', en: 'Cappuccino in a pale blue cup and saucer' },
  },
  {
    id: 'iced',
    name: { nl: 'Iced', en: 'Iced' },
    intro: {
      nl: 'Koud, romig en precies goed voor een zonnige middag aan de gracht.',
      en: 'Cold, creamy and just right for a sunny afternoon by the canal.',
    },
    image: 'hero-iced-latte',
    imageAlt: { nl: 'Iced latte met melk die door de koffie trekt', en: 'Iced latte with milk swirling through the coffee' },
  },
  {
    id: 'specials',
    name: { nl: 'Matcha & specials', en: 'Matcha & specials' },
    intro: {
      nl: 'De drankjes waarvoor je net even omrijdt. Wisselen met de seizoenen.',
      en: 'The drinks worth a detour. Changing with the seasons.',
    },
    image: 'menu-matcha',
    imageAlt: { nl: 'Matcha latte met latte art', en: 'Matcha latte with latte art' },
  },
  {
    id: 'lunch',
    name: { nl: 'Lunch', en: 'Lunch' },
    intro: {
      nl: 'Royaal belegd, vers bereid en gemaakt om te delen. Of juist niet.',
      en: 'Generously filled, freshly made and meant for sharing. Or not.',
    },
    image: 'cat-lunch',
    imageAlt: { nl: 'Toast met avocado en een zacht gekookt ei', en: 'Toast with avocado and a soft-boiled egg' },
  },
  {
    id: 'sweet',
    name: { nl: 'Something sweet', en: 'Something sweet' },
    intro: {
      nl: 'Voor bij de koffie. Of als reden om koffie te halen.',
      en: 'For with your coffee. Or as the reason to get one.',
    },
    image: 'cat-sweet',
    imageAlt: { nl: 'Croissants en koffie op een tafel', en: 'Croissants and coffee on a table' },
  },
];

const base: Pick<MenuItem, 'price' | 'allergens' | 'diet' | 'availability'> = {
  price: null,
  allergens: [],
  diet: [],
  availability: 'always',
};

export const menuItems: MenuItem[] = [
  // Coffee
  { ...base, id: 'espresso', category: 'coffee', name: { nl: 'Espresso', en: 'Espresso' }, description: { nl: 'Kort, krachtig en rond. Het begin van alles.', en: 'Short, bold and round. Where it all begins.' } },
  { ...base, id: 'cappuccino', category: 'coffee', name: { nl: 'Cappuccino', en: 'Cappuccino' }, description: { nl: 'Espresso met zijdezachte melkschuim.', en: 'Espresso with silky foamed milk.' } },
  { ...base, id: 'flat-white', category: 'coffee', name: { nl: 'Flat white', en: 'Flat white' }, description: { nl: 'Dubbele espresso, dun laagje microfoam.', en: 'Double espresso, a thin layer of microfoam.' } },
  { ...base, id: 'latte', category: 'coffee', name: { nl: 'Latte', en: 'Latte' }, description: { nl: 'Mild en romig, met extra veel melk.', en: 'Mild and creamy, with plenty of milk.' } },

  // Iced
  { ...base, id: 'iced-latte', category: 'iced', name: { nl: 'Iced latte', en: 'Iced latte' }, description: { nl: 'Espresso over ijs met koude melk.', en: 'Espresso over ice with cold milk.' }, image: 'hero-iced-latte' },
  { ...base, id: 'iced-vanilla-latte', category: 'iced', name: { nl: 'Iced vanilla latte', en: 'Iced vanilla latte' }, description: { nl: 'Onze iced latte met een zachte toets vanille.', en: 'Our iced latte with a soft touch of vanilla.' }, signature: true },

  // Specials
  { ...base, id: 'strawberry-matcha', category: 'specials', name: { nl: 'Strawberry matcha', en: 'Strawberry matcha' }, description: { nl: 'Laagjes aardbei, melk en ceremoniële matcha.', en: 'Layers of strawberry, milk and ceremonial matcha.' }, signature: true, seasonal: true },
  { ...base, id: 'pistachio-latte', category: 'specials', name: { nl: 'Pistachio latte', en: 'Pistachio latte' }, description: { nl: 'Romig, nootachtig en een tikje zoet.', en: 'Creamy, nutty and a touch sweet.' }, signature: true },
  { ...base, id: 'matcha-latte', category: 'specials', name: { nl: 'Matcha latte', en: 'Matcha latte' }, description: { nl: 'Zacht en grasgroen. Warm of met ijs.', en: 'Soft and grassy green. Hot or iced.' }, image: 'menu-matcha' },

  // Lunch
  { ...base, id: 'burrata-focaccia', category: 'lunch', name: { nl: 'Burrata focaccia', en: 'Burrata focaccia' }, description: { nl: 'Luchtige focaccia, romige burrata, tomaat en basilicum.', en: 'Airy focaccia, creamy burrata, tomato and basil.' }, signature: true, availability: 'lunch' },
  { ...base, id: 'avocado-toast', category: 'lunch', name: { nl: 'Avocado toast', en: 'Avocado toast' }, description: { nl: 'Zuurdesem, geplette avocado, citroen en chili.', en: 'Sourdough, smashed avocado, lemon and chilli.' }, image: 'menu-avocado' },
  { ...base, id: 'chicken-caesar', category: 'lunch', name: { nl: 'Chicken caesar sandwich', en: 'Chicken caesar sandwich' }, description: { nl: 'Gegrilde kip, little gem, parmezaan en caesardressing.', en: 'Grilled chicken, little gem, parmesan and caesar dressing.' }, availability: 'lunch' },
  { ...base, id: 'grilled-vegetables', category: 'lunch', name: { nl: 'Gegrilde groenten', en: 'Grilled vegetables' }, description: { nl: 'Seizoensgroenten van de grill met een frisse kruidenolie.', en: 'Seasonal vegetables from the grill with a fresh herb oil.' }, seasonal: true },

  // Sweet
  { ...base, id: 'cinnamon-roll', category: 'sweet', name: { nl: 'Cinnamon roll', en: 'Cinnamon roll' }, description: { nl: 'Zacht, kaneel en precies plakkerig genoeg.', en: 'Soft, cinnamon and just sticky enough.' }, image: 'm-cinnamon' },
  { ...base, id: 'chocolate-chip-cookie', category: 'sweet', name: { nl: 'Chocolate chip cookie', en: 'Chocolate chip cookie' }, description: { nl: 'Krokante rand, zachte kern, flinke stukken chocolade.', en: 'Crisp edge, soft centre, big chunks of chocolate.' }, image: 'menu-cookies' },
  { ...base, id: 'pistachio-croissant', category: 'sweet', name: { nl: 'Pistachio croissant', en: 'Pistachio croissant' }, description: { nl: 'Roomboter croissant met pistachecrème.', en: 'Butter croissant with pistachio cream.' }, signature: true, image: 'menu-croissant' },
  { ...base, id: 'banana-bread', category: 'sweet', name: { nl: 'Banana bread', en: 'Banana bread' }, description: { nl: 'Een dikke plak, licht geroosterd.', en: 'A thick slice, lightly toasted.' } },
];

export const itemsByCategory = (id: CategoryId) => menuItems.filter((i) => i.category === id);

export function formatPrice(price: number | null, lang: Lang): string | null {
  if (price === null) return null;
  return new Intl.NumberFormat(lang === 'nl' ? 'nl-NL' : 'en-GB', { style: 'currency', currency: 'EUR' }).format(price);
}
