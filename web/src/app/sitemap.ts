import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { isPublicIndexingEnabled } from "@/config/indexing";
import { alternatePagePaths, locales, pages } from "@/config/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isPublicIndexingEnabled()) return [];

  const origin = `https://${business.domain}`;

  return pages.flatMap((page) => {
    const paths = alternatePagePaths(page);
    const languages = {
      fr: origin + paths.fr,
      en: origin + paths.en,
      "x-default": origin + paths["x-default"],
    };

    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
