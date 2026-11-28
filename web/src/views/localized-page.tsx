import { Container, SectionHeading } from "@/components/ui";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { business, faviconPath, siteUrl, websiteJsonLd } from "@/config/business";
import { isPublicIndexingEnabled } from "@/config/indexing";
import { alternatePagePaths, defaultLocale, pagePath, type Locale, type Page } from "@/config/routes";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import type { Copy } from "@/content/types";
import { About } from "./about";
import { Contact } from "./contact";
import { Home } from "./home";
import { ProductsPage } from "./products";
import { Wholesale } from "./wholesale";

const content = { fr, en };
const views = { products: ProductsPage, about: About, wholesale: Wholesale, contact: Contact };

function introduction(copy: Copy, page: Page) {
  return page === "about" ? copy.interior.aboutIntroduction : copy.pages[page].description;
}

function InteriorPage({ locale, page, copy }: { locale: Locale; page: Exclude<Page, "home">; copy: Copy }) {
  const View = views[page];

  return (
    <>
      <div className="bg-warm-accent">
        <Container className="space-y-3 pt-8 pb-10 nav:pt-14 nav:pb-16">
          <SectionHeading as="h1">{copy.interior.title[page]}</SectionHeading>
          <p className="max-w-measure text-lg text-link">{introduction(copy, page)}</p>
        </Container>
      </div>
      <View locale={locale} copy={copy} />
    </>
  );
}

export function pageMetadata(locale: Locale, page: Page): Metadata {
  const copy = content[locale];
  const pageTitle = page === "contact" ? copy.interior.title.contact : copy.pages[page].title;
  const title = `${pageTitle} | ${business.name}`;
  const description = introduction(copy, page);
  const path = pagePath(locale, page);
  return {
    title,
    description,
    icons: { icon: faviconPath },
    openGraph: {
      type: "website",
      title,
      description,
      siteName: business.name,
      url: path,
      locale: locale === "fr" ? "fr_CM" : "en_CM",
      alternateLocale: locale === "fr" ? "en_CM" : "fr_CM",
      images: [{ url: "/images/bonjour-douala-logo.png", alt: business.name }],
    },
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
      languages: alternatePagePaths(page),
    },
    robots: isPublicIndexingEnabled() ? undefined : { index: false, follow: false },
  };
}

export function LocalizedPage({ locale, page }: { locale: Locale; page: Page }) {
  const copy = content[locale];
  return (
    <>
      {locale === defaultLocale && page === "home" && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: websiteJsonLd }} />
      )}
      <a className="skip-link" href="#main">{copy.skip}</a>
      <SiteHeader locale={locale} page={page} copy={copy} />
      <main id="main" tabIndex={-1}>
        {page === "home"
          ? <Home locale={locale} copy={copy} />
          : <InteriorPage locale={locale} page={page} copy={copy} />}
      </main>
      <SiteFooter locale={locale} copy={copy} />
    </>
  );
}
