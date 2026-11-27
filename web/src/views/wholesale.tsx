import { ContactActions } from "@/components/contact-actions";
import type { Copy } from "@/content/types";

export function Wholesale({ copy }: { copy: Copy }) {
  return (
    <>
      <p>{copy.pages.wholesale.description}</p>
      <ContactActions copy={copy} />
    </>
  );
}
