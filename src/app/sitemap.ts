import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/content/projects";

const siteUrl = "https://gandhimeet.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...getAllProjects().map(({ slug }) => ({
      url: `${siteUrl}/projects/${slug}`,
    })),
  ];
}
