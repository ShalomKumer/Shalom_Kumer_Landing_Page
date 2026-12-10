import he from './he.json';
import en from './en.json';

export const locales = ['he', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'he';

/** A value that exists once per language. */
export type Localized<T> = Record<Locale, T>;

export const directions: Localized<'rtl' | 'ltr'> = { he: 'rtl', en: 'ltr' };

const dictionaries = { he, en };
export type TranslationKey = keyof typeof he;

/** Returns the UI string for a key, falling back to the default language. */
export function t(locale: Locale, key: TranslationKey): string {
  const dictionary: Record<string, string> = dictionaries[locale];
  return dictionary[key] ?? dictionaries[defaultLocale][key];
}

/** Builds a site path for a locale: ('en', 'privacy') -> '/en/privacy/'. */
export function localizedPath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return clean ? `${prefix}/${clean}/` : `${prefix}/`;
}

/** Removes the locale prefix from a pathname: '/en/privacy/' -> 'privacy'. */
export function stripLocale(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (locales.includes(segments[0] as Locale)) segments.shift();
  return segments.join('/');
}

/** Returns the other language of a two-language site. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'he' ? 'en' : 'he';
}
