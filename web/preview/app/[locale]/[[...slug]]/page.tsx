import { notFound } from "next/navigation";
import { ContactActions } from "@/components/contact-actions";
import { ResponsiveImage } from "@/components/responsive-image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button, ButtonLink, Container, DevelopmentNote, SectionHeading, TextLink } from "@/components/ui";
import { isLocale, pagePath, pages, slugs } from "@/config/routes";
import { en } from "@/content/en";
import { fr } from "@/content/fr";
import { Products } from "@/views/products";

const colors = [
  ["--color-brand-red", "Rouge principal / Primary red"],
  ["--color-brand-blue", "Bleu secondaire / Secondary blue"],
  ["--color-brand-yellow", "Jaune accent / Golden yellow accent"],
];

export default async function PreviewPage({ params }: {
  params: Promise<{ locale: string; slug?: string[] }>;
}) {
  const { locale, slug = [] } = await params;
  if (!isLocale(locale) || slug.length > 1) notFound();
  const page = pages.find((key) => slugs[key][locale] === (slug[0] ?? ""));
  if (!page) notFound();
  const copy = locale === "fr" ? fr : en;
  const french = locale === "fr";

  return (
    <>
      <a className="skip-link" href="#main">{copy.skip}</a>
      <SiteHeader locale={locale} page={page} copy={copy} />
      <main id="main" tabIndex={-1}>
        <Container className="space-y-section py-section">
          <div className="space-y-3">
            <SectionHeading as="h1">{french ? "Aperçu des composants" : "Component preview"}</SectionHeading>
            <DevelopmentNote>{copy.draft}</DevelopmentNote>
          </div>

          <section className="space-y-4" aria-labelledby="palette">
            <h2 id="palette" className="text-section font-title text-link">Palette</h2>
            <ul className="flex flex-wrap gap-4">
              {colors.map(([token, label]) => (
                <li key={token} className="w-36 space-y-2 text-label">
                  <span className="block h-12 rounded-control border border-line" style={{ backgroundColor: `var(${token})` }} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4" aria-labelledby="type">
            <h2 id="type" className="text-section font-title text-link">{french ? "Typographie et espacement" : "Typography and spacing"}</h2>
            <div className="max-w-measure space-y-4 rounded-panel border border-line bg-warm p-gutter">
              <p className="text-display font-title text-link">Bonjour Douala</p>
              <SectionHeading as="h3">{fr.pages.about.title}</SectionHeading>
              <p lang="fr">{fr.pages.home.description}</p>
              <p lang="en">{en.pages.home.description}</p>
              <p lang="en" className="text-label text-muted">Your satisfaction is our success.</p>
            </div>
          </section>

          <section className="space-y-4" aria-labelledby="actions">
            <h2 id="actions" className="text-section font-title text-link">{french ? "Boutons et liens" : "Buttons and links"}</h2>
            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href={pagePath(locale, "products")}>{copy.pages.products.title}</ButtonLink>
              <ButtonLink variant="secondary" href={pagePath(locale, "contact")}>{copy.pages.contact.title}</ButtonLink>
              <Button disabled>{french ? "Indisponible" : "Unavailable"}</Button>
              <TextLink href={pagePath(locale, "about")}>{copy.pages.about.title}</TextLink>
            </div>
            <ContactActions copy={copy} />
          </section>

          <section className="space-y-4" aria-labelledby="imagery">
            <h2 id="imagery" className="text-section font-title text-link">{french ? "Images et fiches produits" : "Images and product cards"}</h2>
            <div className="max-w-64 overflow-hidden rounded-panel border border-line">
              <ResponsiveImage placeholder={copy.imagePlaceholder} />
            </div>
            <Products locale={locale} copy={copy} heading="h3" />
          </section>
        </Container>
      </main>
      <SiteFooter locale={locale} copy={copy} />
    </>
  );
}
