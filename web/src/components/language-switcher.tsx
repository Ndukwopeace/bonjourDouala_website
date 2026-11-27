import { locales, pagePath, type Locale, type Page } from "@/config/routes";

const languageNames = { fr: "Français", en: "English" };

export function LanguageSwitcher({ locale, page, label }: { locale: Locale; page: Page; label: string }) {
  return (
    <nav aria-label={label} data-language-switcher>
      <ul className="flex items-center">
        {locales.map((language) => (
          <li key={language}>
            <a className="nav-link px-1" aria-label={`${language.toUpperCase()} — ${languageNames[language]}`} lang={language} hrefLang={language} href={pagePath(language, page)}
              aria-current={locale === language ? "page" : undefined}>
              {language.toUpperCase()}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
