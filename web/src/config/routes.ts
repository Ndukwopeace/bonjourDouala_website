export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale = "en" satisfies Locale;

export const slugs = {
  home: { fr: "", en: "" },
  products: { fr: "produits", en: "products" },
  about: { fr: "a-propos", en: "about" },
  wholesale: { fr: "revendeurs", en: "wholesale" },
  contact: { fr: "contact", en: "contact" },
} as const satisfies Record<string, Record<Locale, string>>;

export type Page = keyof typeof slugs;
export const pages = Object.keys(slugs) as Page[];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function pagePath(locale: Locale, page: Page) {
  const slug = slugs[page][locale];
  return slug ? `/${locale}/${slug}/` : `/${locale}/`;
}

export function alternatePagePaths(page: Page) {
  return { fr: pagePath("fr", page), en: pagePath("en", page), "x-default": pagePath(defaultLocale, page) };
}
