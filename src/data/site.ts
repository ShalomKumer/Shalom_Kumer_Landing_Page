import type { Localized } from '../i18n/translate';

// Single source for identity, contact and business details.
// Every value marked PLACEHOLDER must be replaced before launch (iron rule 7);
// `draft: true` shows a banner on every page until then.
export const site = {
  draft: true,
  monogram: 'SK.',
  name: { he: 'שלום קומער', en: 'Shalom Kumer' } satisfies Localized<string>,
  description: {
    he: 'מערכות מותאמות אישית לעסקים, לארגונים וליזמים: אפיון, עיצוב ופיתוח.',
    en: 'Custom systems for businesses, organisations and founders: planning, design and development.',
  } satisfies Localized<string>,
  contact: {
    whatsapp: '972500000000', // PLACEHOLDER - international format, digits only
    phone: '+972500000000', // PLACEHOLDER
    phoneDisplay: '050-000-0000', // PLACEHOLDER
    email: 'name@example.com', // PLACEHOLDER
    calendarUrl: '', // empty hides the "book a meeting" button
  },
  business: {
    legalName: { he: '[שם העסק]', en: '[Business name]' } satisfies Localized<string>, // PLACEHOLDER
    address: { he: '[עיר]', en: '[City]' } satisfies Localized<string>, // PLACEHOLDER
  },
};
