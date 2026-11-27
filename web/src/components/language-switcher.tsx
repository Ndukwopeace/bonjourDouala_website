import { locales, pagePath, type Locale, type Page } from "@/config/routes";

const languageNames = { fr: "Français", en: "English" };

export function LanguageSwitcher({ locale, page, label }: { locale: Locale; page: Page; label: string }) {
  return (
    <nav aria-label={label} data-language-switcher>
      <ul className="flex flex-wrap gap-3">
        {locales.map((language) => (
          <li key={language}>
            <a lang={language} hrefLang={language} href={pagePath(language, page)}
              aria-current={locale === language ? "page" : undefined}>
              {languageNames[language]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
