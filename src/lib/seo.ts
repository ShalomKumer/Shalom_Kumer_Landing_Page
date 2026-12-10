import { localizedPath, locales, stripLocale, type Locale } from '../i18n/translate';

export interface PageMeta {
  canonical?: string;
  alternates: { locale: Locale; href: string }[];
}

/** Builds canonical and hreflang URLs; absolute only when the site URL is known. */
export function buildPageMeta(pathname: string, locale: Locale, siteUrl?: URL): PageMeta {
  const path = stripLocale(pathname);
  const toHref = (target: Locale) => {
    const relative = localizedPath(target, path);
    return siteUrl ? new URL(relative, siteUrl).href : relative;
  };
  return {
    canonical: siteUrl ? toHref(locale) : undefined,
    alternates: locales.map((target) => ({ locale: target, href: toHref(target) })),
  };
}
