import type { MetadataRoute } from "next";

// Built once into out/robots.txt
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://biely.dev/sitemap.xml",
  };
}
