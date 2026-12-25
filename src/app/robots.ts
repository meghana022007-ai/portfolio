import type { MetadataRoute } from "next";

const SITE_URL = "https://portfolio-beige-three-7gh9o4foe1.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
