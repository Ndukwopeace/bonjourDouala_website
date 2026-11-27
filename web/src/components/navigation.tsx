import { pagePath, pages, type Locale, type Page } from "@/config/routes";
import type { Copy } from "@/content/types";

export function Navigation({ locale, page, copy }: { locale: Locale; page: Page; copy: Copy }) {
  return (
    <nav aria-label={copy.navigate}>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {pages.map((item) => (
          <li key={item}>
            <a href={pagePath(locale, item)} aria-current={page === item ? "page" : undefined}>
              {copy.pages[item].title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function MobileMenu(props: Parameters<typeof Navigation>[0]) {
  return (
    <details className="md:hidden">
      <summary className="cursor-pointer">{props.copy.menu}</summary>
      <div className="mt-3"><Navigation {...props} /></div>
    </details>
  );
}
