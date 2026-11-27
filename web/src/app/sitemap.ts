import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { locales, pagePath, pages } from "@/config/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = `https://${business.domain}`;

  return pages.flatMap((page) => {
    const languages = {
      fr: `${origin}${pagePath("fr", page)}`,
      en: `${origin}${pagePath("en", page)}`,
    };

    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
