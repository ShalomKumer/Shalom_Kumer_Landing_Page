import type { Localized } from '../i18n/translate';

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

// Real testimonials only (iron rule 9). While the lists are empty the section is not rendered.
export const testimonials: Localized<Testimonial[]> = { he: [], en: [] };
