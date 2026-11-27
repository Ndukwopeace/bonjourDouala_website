import Image from "next/image";
import { pagePath, pages, type Locale, type Page } from "@/config/routes";
import type { Copy } from "@/content/types";

export function Navigation({ locale, page, copy, vertical = false }: { locale: Locale; page: Page; copy: Copy; vertical?: boolean }) {
  return (
    <nav aria-label={copy.navigate}>
      <ul className={vertical ? "grid gap-1" : "flex flex-wrap gap-1"}>
        {pages.map((item) => (
          <li key={item}>
            <a className={vertical ? "nav-link w-full justify-start px-4 py-2" : "nav-link"} href={pagePath(locale, item)} aria-current={page === item ? "page" : undefined}>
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
    <details className="mobile-menu nav:hidden">
      <summary className="grid size-target cursor-pointer list-none place-items-center rounded-control hover:bg-warm motion-safe:transition-colors motion-safe:duration-250 [&::-webkit-details-marker]:hidden">
        <Image src="/icons/menu.svg" width={24} height={14} alt="" unoptimized />
        <span className="sr-only">{props.copy.menu}</span>
      </summary>
      <div className="mobile-menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-var(--site-header-height))] overflow-y-auto border-y border-link/20 bg-warm-accent px-5 py-3 shadow-card">
        <Navigation {...props} vertical />
      </div>
    </details>
  );
}
