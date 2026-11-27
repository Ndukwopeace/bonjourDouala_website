import { ContactActions } from "@/components/contact-actions";
import { business } from "@/config/business";
import type { Copy } from "@/content/types";

export function Contact({ copy }: { copy: Copy }) {
  return (
    <>
      <address className="not-italic">{business.address}</address>
      {business.openingHours && <p>{copy.hours}: {business.openingHours}</p>}
      <ContactActions copy={copy} />
    </>
  );
}
