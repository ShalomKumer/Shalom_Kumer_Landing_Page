import { getEntry } from 'astro:content';
import type { Locale } from '../i18n/translate';

export const legalSlugs = ['privacy', 'terms', 'cookies', 'accessibility'] as const;
export type LegalSlug = (typeof legalSlugs)[number];

/** Static paths for the four legal pages. */
export function legalStaticPaths() {
  return legalSlugs.map((legal) => ({ params: { legal } }));
}

/** Loads one legal page in one language; fails the build if it is missing. */
export async function getLegalPage(locale: Locale, slug: LegalSlug) {
  const entry = await getEntry('legal', `${locale}/${slug}`);
  if (!entry) throw new Error(`Missing legal page: ${locale}/${slug}`);
  return entry;
}
