import { ContactIcon } from "@/components/contact-icon";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { business, contactLinks } from "@/config/business";
import type { Copy } from "@/content/types";

export function Contact({ copy }: { copy: Copy }) {
  const { interior } = copy;
  const channels = [
    { kind: "whatsapp", label: "WhatsApp", value: business.whatsapp, href: contactLinks.whatsapp, action: interior.whatsappAction, description: interior.whatsappGuidance },
    { kind: "email", label: copy.email, value: business.email, href: contactLinks.email, action: interior.emailAction, description: interior.emailGuidance },
  ] as const;

  return (
    <Container className="grid gap-4 py-section card:grid-cols-2 nav:grid-cols-3 nav:gap-6">
      {channels.map((channel) => (
        <section key={channel.kind} data-reveal="section" className="flex flex-col gap-3 rounded-panel border border-line p-panel nav:p-panel-wide">
          <div className="flex items-center gap-3 text-link">
            <ContactIcon kind={channel.kind} />
            <SectionHeading>{channel.label}</SectionHeading>
          </div>
          <p className="font-ui text-link">{channel.value}</p>
          <p>{channel.description}</p>
          <ButtonLink className="mt-auto self-start" href={channel.href} variant={channel.kind === "email" ? "secondary" : "primary"}>{channel.action}</ButtonLink>
        </section>
      ))}
      <section data-reveal="section" className="space-y-3 rounded-panel border-s-4 border-warm-accent bg-warm p-panel nav:p-panel-wide">
        <div className="flex items-center gap-3 text-link">
          <ContactIcon kind="location" />
          <SectionHeading>{interior.location}</SectionHeading>
        </div>
        <address className="font-ui text-link not-italic">{business.address}, {business.city}</address>
        <p>{interior.locationGuidance}</p>
        {business.openingHours && <p>{copy.hours}: {business.openingHours}</p>}
      </section>
    </Container>
  );
}
