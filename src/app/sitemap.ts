import type { MetadataRoute } from "next";

const BASE_URL = "https://www.adwogi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about-us`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/insights`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/our-work`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${BASE_URL}/services/branding-identity`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/services/performance-marketing`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/services/social-media-marketing`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/services/video-motion-graphics`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
