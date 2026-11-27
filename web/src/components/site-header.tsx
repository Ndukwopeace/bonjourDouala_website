import { business } from "@/config/business";
import { pagePath, type Locale, type Page } from "@/config/routes";
import type { Copy } from "@/content/types";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu, Navigation } from "./navigation";

export function SiteHeader({ locale, page, copy }: { locale: Locale; page: Page; copy: Copy }) {
  return (
    <header className="border-b border-brand-blue/20">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-4">
        <a className="font-bold" href={pagePath(locale, "home")}>{business.name}</a>
        <div className="hidden md:block"><Navigation locale={locale} page={page} copy={copy} /></div>
        <MobileMenu locale={locale} page={page} copy={copy} />
        <LanguageSwitcher locale={locale} page={page} label={copy.languages} />
      </div>
    </header>
  );
}
