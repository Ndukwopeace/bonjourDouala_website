import { ContactActions } from "@/components/contact-actions";
import { ResponsiveImage } from "@/components/responsive-image";
import { Container, SectionHeading, TextLink } from "@/components/ui";
import { pagePath, type Locale } from "@/config/routes";
import { wholesalePhotography } from "@/content/photography";
import type { Copy } from "@/content/types";

export function Wholesale({ locale, copy }: { locale: Locale; copy: Copy }) {
  const { interior } = copy;
  const steps = [
    [interior.distributionHeading, interior.distribution],
    [interior.bulkHeading, interior.bulk],
    [interior.partnershipHeading, interior.partnership],
  ];

  return (
    <Container className="grid items-start gap-6 py-section nav:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] nav:gap-12">
      <ResponsiveImage
        className="aspect-[4/3] rounded-3xl bg-placeholder"
        eager
        image={{ src: wholesalePhotography.src, alt: wholesalePhotography.alt[locale], caption: copy.stockPhoto }}
      />
      <div className="space-y-6 nav:space-y-8">
        <section data-reveal="section" className="space-y-4">
          <SectionHeading>{interior.processHeading}</SectionHeading>
          <ol className="list-decimal space-y-4 ps-6 marker:font-bold marker:text-link">
            {steps.map(([title, description]) => (
              <li key={title} className="space-y-1 ps-2">
                <h3 className="text-lg font-title text-link">{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>
        <section data-reveal="section" className="space-y-4 rounded-panel bg-warm p-panel nav:p-panel-wide">
          <SectionHeading>{interior.wholesaleAction}</SectionHeading>
          <p>{interior.wholesaleGuidance}</p>
          <ContactActions copy={copy} />
          <p><TextLink href={pagePath(locale, "products")}>{copy.home.catalogueAction}</TextLink></p>
          <p><TextLink href={pagePath(locale, "contact")}>{interior.wholesaleContactAction}</TextLink></p>
        </section>
      </div>
    </Container>
  );
}
