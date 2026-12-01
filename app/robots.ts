import type { MetadataRoute } from "next";

// Le spune motoarelor de cautare ca au voie peste tot si unde e sitemap-ul.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.offhour.ro/sitemap.xml",
    host: "https://www.offhour.ro",
  };
}