import { BrandMark } from "./brand-mark";
import { ContactIcon } from "./contact-icon";
import { business, contactLinks } from "@/config/business";
import { pagePath, pages, type Locale } from "@/config/routes";
import type { Copy } from "@/content/types";

const footerLink = "inline-flex min-h-6 items-center underline-offset-4 hover:underline focus-visible:outline-white";

export function SiteFooter({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <footer className="bg-action text-on-action">
      <div className="mx-auto max-w-[90rem] px-5 pt-8 pb-5 nav:px-[5%] nav:pt-12 nav:pb-6">
        <div className="grid gap-8 sm:grid-cols-2 nav:grid-cols-[1.1fr_1fr_.9fr]">
          <div className="space-y-2">
            <a className={`${footerLink} rounded-xl bg-surface px-3 py-2`} href={pagePath(locale, "home")}>
              <BrandMark size="footer" />
            </a>
            <p className="text-label">{copy.home.slogan}</p>
          </div>
          <div className="space-y-2">
            <h2 className="font-ui">{copy.home.footerNavigation}</h2>
            <ul className="text-label">
              {pages.map((page) => (
                <li key={page}><a className={footerLink} href={pagePath(locale, page)}>{copy.pages[page].title}</a></li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 text-label">
            <h2 className="text-base font-ui"><a className={footerLink} href={pagePath(locale, "contact")}>{copy.pages.contact.title}</a></h2>
            <ul className="space-y-2">
              <li><a className={`${footerLink} gap-2`} href={contactLinks.whatsapp}><ContactIcon kind="whatsapp" /><span>WhatsApp · {business.whatsapp}</span></a></li>
              <li><a className={`${footerLink} gap-2`} href={contactLinks.email}><ContactIcon kind="email" /><span>{business.email}</span></a></li>
              <li className="flex items-center gap-2"><ContactIcon kind="location" /><span>{business.address}, {business.city}</span></li>
            </ul>
          </div>
        </div>
        <p className="mt-6 border-t border-white/40 pt-4 text-label nav:mt-8 nav:text-center">&copy; {new Date().getUTCFullYear()} {business.name}</p>
      </div>
    </footer>
  );
}
