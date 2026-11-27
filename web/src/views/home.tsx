import { pagePath, type Locale } from "@/config/routes";
import type { Copy } from "@/content/types";

export function Home({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <ul className="flex flex-wrap gap-4">
      <li><a href={pagePath(locale, "products")}>{copy.pages.products.title}</a></li>
      <li><a href={pagePath(locale, "contact")}>{copy.pages.contact.title}</a></li>
    </ul>
  );
}
