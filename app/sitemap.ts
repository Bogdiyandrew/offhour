import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.offhour.ro";
  const routes = ["", "/despre", "/contact"];

  return routes.flatMap((route) => [
    {
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          ro: `${baseUrl}${route}`,
          en: `${baseUrl}/en${route}`,
        },
      },
    },
    {
      url: `${baseUrl}/en${route}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          ro: `${baseUrl}${route}`,
          en: `${baseUrl}/en${route}`,
        },
      },
    },
  ]);
}