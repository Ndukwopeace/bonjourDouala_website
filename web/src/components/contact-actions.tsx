import { ButtonLink } from "./ui";
import { business, contactLinks } from "@/config/business";
import type { Copy } from "@/content/types";

export function ContactActions({ copy, showDestinations = false }: { copy: Copy; showDestinations?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-4">
      <li className="max-w-full space-y-2">
        <ButtonLink href={contactLinks.whatsapp}>{copy.interior.wholesaleWhatsappAction}</ButtonLink>
        {showDestinations && <p className="text-label text-muted">{business.whatsapp}</p>}
      </li>
      <li className="max-w-full space-y-2">
        <ButtonLink variant="secondary" href={contactLinks.email}>{copy.interior.wholesaleEmailAction}</ButtonLink>
        {showDestinations && <p className="text-label text-muted">{business.email}</p>}
      </li>
    </ul>
  );
}
