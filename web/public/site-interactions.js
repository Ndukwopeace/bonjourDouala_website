(() => {
  const header = document.querySelector("[data-site-header]");
  if (header) {
    const menu = header.querySelector(".mobile-menu");
    const updateShadow = () => header.toggleAttribute("data-scrolled", window.scrollY > 0);
    window.addEventListener("scroll", updateShadow, { passive: true });
    header.addEventListener("click", (event) => {
      if (menu?.open && event.target instanceof Element && event.target.closest("a[href]")) {
        menu.open = false;
      }
    });
    header.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !menu?.open) return;
      event.preventDefault();
      menu.open = false;
      menu.querySelector("summary")?.focus();
    });
  }

  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll("#main [data-reveal]");
  if (!targets.length) return;

  const seen = new WeakSet();
  const observer = new IntersectionObserver((entries) => {
    let productDelay = 0;
    for (const { isIntersecting, target } of entries) {
      const initial = !seen.has(target);
      seen.add(target);
      if (!isIntersecting) continue;
      if (initial) {
        observer.unobserve(target);
        continue;
      }
      if (target.dataset.reveal === "product") {
        target.style.setProperty("--reveal-delay", `${productDelay}ms`);
        productDelay += 80;
      }
      target.dataset.entered = "";
      observer.unobserve(target);
    }
  }, { rootMargin: "0px 0px -16px" });
  targets.forEach((target) => observer.observe(target));
})();
