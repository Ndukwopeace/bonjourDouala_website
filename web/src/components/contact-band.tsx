import { pagePath, type Locale } from "@/config/routes";
import { ButtonLink, Container, SectionHeading } from "./ui";

export function ContactBand({ locale, label, title }: { locale: Locale; label: string; title: string }) {
  return (
    <section className="bg-warm-accent">
      <Container className="space-y-4 py-10 card:text-center nav:py-14">
        <div data-reveal="section" className="space-y-4">
          <SectionHeading>{title}</SectionHeading>
          <ButtonLink className="w-full card:w-auto" href={pagePath(locale, "contact")}>{label}</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
