import type { MetadataRoute } from "next";
import { builtProjects } from "@/data/site";

// Built once into out/sitemap.xml
export const dynamic = "force-static";

const site = "https://biely.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site}/` },
    { url: `${site}/projects/` },
    ...builtProjects.map((project) => ({
      url: `${site}/projects/${project.slug}/`,
    })),
  ];
}
