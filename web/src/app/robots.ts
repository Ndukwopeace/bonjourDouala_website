import type { MetadataRoute } from "next";
import { business } from "@/config/business";
import { isPublicIndexingEnabled } from "@/config/indexing";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isPublicIndexingEnabled() ? `https://${business.domain}/sitemap.xml` : undefined,
  };
}
