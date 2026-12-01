import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projectsData } from "@/data/projects";
import { aiLabTools } from "@/data/ai-lab";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/work",
    "/ai-lab",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const labRoutes = aiLabTools.map((tool) => ({
    url: `${baseUrl}/ai-lab/${tool.slug}`,
    lastModified: new Date(tool.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...labRoutes];
}
