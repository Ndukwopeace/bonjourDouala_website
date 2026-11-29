import { pagePath, type Locale, type Page } from "@/config/routes";
import { ButtonLink, Container, SectionHeading, TextLink } from "./ui";

export function ContactBand({ locale, label, title, related }: {
  locale: Locale;
  label: string;
  title: string;
  related: { page: Page; label: string };
}) {
  return (
    <section className="bg-warm-accent">
      <Container className="space-y-4 py-10 card:text-center nav:py-14">
        <div data-reveal="section" className="space-y-4">
          <SectionHeading>{title}</SectionHeading>
          <ButtonLink className="w-full card:w-auto" href={pagePath(locale, "contact")}>{label}</ButtonLink>
          <p><TextLink href={pagePath(locale, related.page)}>{related.label}</TextLink></p>
        </div>
      </Container>
    </section>
  );
}
