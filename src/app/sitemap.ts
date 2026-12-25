import type { MetadataRoute } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const SITE_URL = "https://portfolio-beige-three-7gh9o4foe1.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes: MetadataRoute.Sitemap = PORTFOLIO_DATA.projects.map(
    (project) => ({
      url: `${SITE_URL}/projects/${project.id}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projectRoutes,
  ];
}
