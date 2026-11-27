import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business } from "@/config/business";
import { pagePath, type Locale, type Page } from "@/config/routes";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { About } from "./about";
import { Contact } from "./contact";
import { Home } from "./home";
import { Products } from "./products";
import { Wholesale } from "./wholesale";

const content = { fr, en };
const views = { home: Home, products: Products, about: About, wholesale: Wholesale, contact: Contact };

export function pageMetadata(locale: Locale, page: Page): Metadata {
  const { title, description } = content[locale].pages[page];
  return {
    title: page === "home" ? business.name : `${title} | ${business.name}`,
    description,
    metadataBase: new URL(`https://${business.domain}`),
    alternates: {
      canonical: pagePath(locale, page),
      languages: { fr: pagePath("fr", page), en: pagePath("en", page) },
    },
    robots: { index: false, follow: false }, // Development content is pending approval.
  };
}

export function LocalizedPage({ locale, page }: { locale: Locale; page: Page }) {
  const copy = content[locale];
  const View = views[page];
  return (
    <>
      <a className="sr-only focus:not-sr-only focus:inline-block focus:m-4" href="#main">{copy.skip}</a>
      <SiteHeader locale={locale} page={page} copy={copy} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl space-y-5 px-4 py-8">
        <h1 className="text-3xl font-bold">{page === "home" ? business.name : copy.pages[page].title}</h1>
        <p className="border-l-4 border-brand-yellow pl-3 text-sm">{copy.draft}</p>
        {page === "home" && <p>{copy.pages.home.description}</p>}
        <View locale={locale} copy={copy} />
      </main>
      <SiteFooter locale={locale} contactLabel={copy.pages.contact.title} />
    </>
  );
}
