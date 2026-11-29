import { ContactBand } from "@/components/contact-band";
import { ResponsiveImage } from "@/components/responsive-image";
import { Container, SectionHeading } from "@/components/ui";
import type { Locale } from "@/config/routes";
import { homePhotography } from "@/content/photography";
import type { Copy } from "@/content/types";

export function About({ locale, copy }: { locale: Locale; copy: Copy }) {
  const { interior } = copy;

  return (
    <>
      <Container className="grid items-center gap-6 py-section card:grid-cols-2 nav:gap-12">
        <div data-reveal="story-image">
          <ResponsiveImage
            className="aspect-[4/3] rounded-3xl bg-placeholder"
            eager
            image={{ src: homePhotography.story.src, alt: homePhotography.story.alt[locale], caption: copy.stockPhoto }}
          />
        </div>
        <section className="space-y-3" data-reveal="story-copy">
          <SectionHeading>{interior.storyHeading}</SectionHeading>
          <p className="max-w-measure">{copy.pages.about.description}</p>
        </section>
      </Container>
      <Container className="pb-section">
        <section data-reveal="section" className="space-y-3 rounded-panel border-s-4 border-warm-accent bg-warm p-panel nav:p-panel-wide">
          <SectionHeading>{interior.visionHeading}</SectionHeading>
          <p className="max-w-measure">{interior.vision}</p>
          <ul className="grid gap-3 card:grid-cols-3">
            {interior.values.map((value) => (
              <li key={value} className="rounded-control border border-line bg-surface px-4 py-3 font-ui text-link">{value}</li>
            ))}
          </ul>
          <p className="font-ui text-link">{copy.home.slogan}</p>
        </section>
      </Container>
      <ContactBand locale={locale} label={interior.contactAction} title={interior.aboutQuestion} related={{ page: "products", label: interior.aboutCatalogueAction }} />
    </>
  );
}
