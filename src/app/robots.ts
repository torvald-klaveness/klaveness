import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { isIndexable } from "@/lib/indexing";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isIndexable
      ? { userAgent: "*", allow: "/", disallow: "/strategy-week-2027" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
