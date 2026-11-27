import type { ReactNode } from "react";

export function FixedHeader({ children }: { children: ReactNode }) {
  return (
    <div className="h-(--site-header-height)">
      <header data-site-header className="fixed top-0 left-0 z-50 h-(--site-header-height) w-full bg-warm-accent text-link motion-safe:transition-shadow data-[scrolled]:shadow-card">
        {children}
      </header>
      <script src="/site-interactions.js" defer />
    </div>
  );
}
