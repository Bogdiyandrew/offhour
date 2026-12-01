import type { MetadataRoute } from "next";

const BASE = "https://www.offhour.ro";
// Lista paginilor pentru Google. Cand adaugi o pagina noua, o pui si aici.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/despre`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ];
}