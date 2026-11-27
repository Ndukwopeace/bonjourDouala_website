import { BrandMark } from "./brand-mark";
import { pagePath, type Locale, type Page } from "@/config/routes";
import type { Copy } from "@/content/types";
import { FixedHeader } from "./fixed-header";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu, Navigation } from "./navigation";

export function SiteHeader({ locale, page, copy }: { locale: Locale; page: Page; copy: Copy }) {
  return (
    <FixedHeader>
      <div className="mx-auto grid h-full max-w-[90rem] grid-cols-[auto_1fr_auto] items-center gap-1 px-3 nav:grid-cols-[1fr_auto_auto] nav:gap-4 nav:px-[5%]">
        <MobileMenu locale={locale} page={page} copy={copy} />
        <a className="justify-self-center nav:justify-self-start" href={pagePath(locale, "home")}>
          <BrandMark eager />
        </a>
        <div className="hidden nav:block"><Navigation locale={locale} page={page} copy={copy} /></div>
        <LanguageSwitcher locale={locale} page={page} label={copy.languages} />
      </div>
    </FixedHeader>
  );
}
