import { contactLinks } from "@/config/business";
import type { Copy } from "@/content/types";

export function ContactActions({ copy }: { copy: Copy }) {
  return (
    <div className="space-y-2">
      <ul className="flex flex-wrap gap-4">
        <li><a href={contactLinks.whatsapp}>WhatsApp</a></li>
        <li><a href={contactLinks.email}>{copy.email}</a></li>
        {contactLinks.telephone && <li><a href={contactLinks.telephone}>{copy.phone}</a></li>}
      </ul>
      <p className="text-sm">{copy.temporaryWhatsapp}</p>
    </div>
  );
}
