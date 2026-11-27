import { business } from "@/config/business";
import { pagePath, type Locale } from "@/config/routes";

export function SiteFooter({ locale, contactLabel }: { locale: Locale; contactLabel: string }) {
  return (
    <footer className="border-t border-brand-blue/20">
      <div className="mx-auto flex max-w-5xl flex-wrap gap-4 px-4 py-4">
        <span>{business.name}</span>
        <a href={pagePath(locale, "contact")}>{contactLabel}</a>
      </div>
    </footer>
  );
}
