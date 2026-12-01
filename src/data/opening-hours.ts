/**
 * Openingstijden — nog niet bekend.
 * Zolang deze lijst leeg is, toont de site “Openingstijden volgen bij de opening”.
 *
 * Voorbeeld (NIET gebruiken zonder bevestiging):
 *   { days: { nl: 'Maandag – vrijdag', en: 'Monday – Friday' }, hours: '08:00 – 17:00', schema: 'Mo-Fr 08:00-17:00' }
 */
export interface OpeningHoursRow {
  days: { nl: string; en: string };
  hours: string;
  /** schema.org openingHours-notatie, voor structured data */
  schema: string;
}

export const openingHours: OpeningHoursRow[] = [];
