import { ResponsiveImage } from "@/components/responsive-image";
import { ButtonLink } from "@/components/ui";
import { pagePath, type Locale } from "@/config/routes";
import { homePhotography } from "@/content/photography";
import type { Copy } from "@/content/types";
import { Products } from "./products";

const shell = "mx-auto w-full max-w-[90rem] px-5 nav:px-[5%]";
const introHeading = "text-[clamp(2rem,10.26vw,2.5rem)] leading-[1.375] nav:text-[clamp(2.75rem,4.445vw,4rem)]";
const sectionHeading = "text-[2rem] leading-tight font-title text-link nav:text-[2.5rem]";
const mobileAction = "w-full sm:w-auto";

export function Home({ locale, copy }: { locale: Locale; copy: Copy }) {
  const { home } = copy;

  return (
    <>
      <section aria-labelledby="home-title" className="bg-warm-accent">
        <div className="nav:pt-[1.0625rem]">
          <div className="relative isolate grid min-h-home-hero items-start overflow-hidden rounded-panel bg-placeholder nav:min-h-home-hero-wide nav:rounded-3xl nav:bg-link-active">
            <div className="hero-copy z-10 col-start-1 row-start-1 grid gap-4 px-5 py-8 text-link nav:ms-[max(0px,calc((100%-90rem)/2))] nav:w-[min(55%,49.5rem)] nav:gap-6 nav:pt-[clamp(7rem,12.08vw,10.875rem)] nav:pb-16 nav:ps-[clamp(4rem,11.25vw,10.125rem)] nav:pe-0 nav:text-on-action nav:[&_a:focus-visible]:outline-white">
              <h1 id="home-title" className={`${introHeading} max-w-[35.625rem] font-title`}>{home.slogan}</h1>
              <p className="text-lg leading-snug nav:text-xl">{home.introduction}</p>
              <div className="flex flex-col gap-4 nav:flex-row nav:flex-wrap nav:gap-5">
                <ButtonLink className={`w-full nav:w-auto nav:min-w-[clamp(11.5rem,15.07vw,13.5625rem)]`} href={pagePath(locale, "products")}>{home.productsAction}</ButtonLink>
                <ButtonLink className={`w-full nav:w-auto nav:min-w-[clamp(11.5rem,15.07vw,13.5625rem)]`} variant="secondary" href={pagePath(locale, "wholesale")}>{home.wholesaleAction}</ButtonLink>
              </div>
            </div>
            <ResponsiveImage
              className="col-start-1 row-start-1 self-stretch"
              image={{ src: homePhotography.hero.src, mobileSrc: homePhotography.heroMobile, alt: homePhotography.hero.alt[locale], caption: copy.stockPhoto }}
              imageClassName="object-[60%_62%] nav:object-[50%_63%]"
              eager
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#fff9edf7,#fff9edf0_48%,transparent_78%)] nav:bg-[linear-gradient(to_right,#102338f2,#102338bd_55%,#1023380d_92%)]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="home-products" className={`${shell} space-y-3 py-6 nav:space-y-7 nav:pt-16 nav:pb-12`}>
        <h2 id="home-products" className={`${sectionHeading} nav:text-center nav:text-[2.625rem]`}>{home.productsTitle}</h2>
        <Products locale={locale} copy={copy} heading="h3" />
        <div className="flex justify-center">
          <ButtonLink variant="secondary" href={pagePath(locale, "products")}>{home.catalogueAction}</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="home-story" className={`${shell} grid items-center gap-4 py-8 nav:grid-cols-[minmax(0,39.875rem)_minmax(0,35rem)] nav:min-h-home-story-wide nav:content-center nav:gap-[5vw] nav:py-12`}>
        <div data-reveal="story-image">
          <ResponsiveImage
            className="min-h-[12.5rem] rounded-panel bg-placeholder nav:min-h-0 nav:aspect-[4/3] nav:rounded-3xl"
            image={{ ...homePhotography.story, alt: homePhotography.story.alt[locale], caption: copy.stockPhoto }}
          />
        </div>
        <div className="space-y-4" data-reveal="story-copy">
          <h2 id="home-story" className={sectionHeading}>{home.storyTitle}</h2>
          <p className="text-lg leading-snug nav:text-xl">{home.storySummary}</p>
          <ButtonLink className={mobileAction} href={pagePath(locale, "about")}>{copy.pages.about.title}</ButtonLink>
        </div>
      </section>

      <section aria-labelledby="home-wholesale" className="bg-warm-accent">
        <div data-reveal="reseller" className={`${shell} grid gap-4 py-8 nav:min-h-home-reseller-wide nav:content-center nav:justify-items-center nav:py-12 nav:text-center`}>
          <h2 id="home-wholesale" className={`${sectionHeading} nav:text-[2.375rem]`}>{home.wholesaleTitle}</h2>
          <p className="text-lg leading-snug text-link nav:text-xl">{home.wholesaleSummary}</p>
          <ButtonLink className={mobileAction} href={pagePath(locale, "wholesale")}>{home.wholesaleAction}</ButtonLink>
        </div>
      </section>
    </>
  );
}
