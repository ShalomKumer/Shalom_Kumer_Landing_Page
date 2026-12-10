import type { Localized } from '../i18n/translate';

// Single source for identity, contact and business details.
// `draft: true` shows a banner on every page and sets noindex; turn it off only
// when every sample or draft text on the site has been replaced.
export const site = {
  draft: true,
  monogram: 'SK.',
  name: { he: 'שלום קומער', en: 'Shalom Kumer' } satisfies Localized<string>,
  description: {
    he: 'מערכות מותאמות אישית לעסקים, לארגונים וליזמים: אפיון, עיצוב ופיתוח.',
    en: 'Custom systems for businesses, organisations and founders: planning, design and development.',
  } satisfies Localized<string>,
  contact: {
    whatsapp: '972584770499', // international format, digits only
    phone: '+972584770499',
    phoneDisplay: '058-477-0499',
    email: 'kumersb@gmail.com',
    calendarUrl: '', // empty hides the "book a meeting" button
  },
  // No registered business yet: the footer shows the personal name only.
  // Set `address` here once there is a business address to publish.
  business: {
    legalName: { he: 'שלום קומער', en: 'Shalom Kumer' } satisfies Localized<string>,
    address: undefined as Localized<string> | undefined,
  },
};
