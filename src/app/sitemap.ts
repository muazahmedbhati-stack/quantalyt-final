import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { serviceHubs } from "@/data/service-hubs";
import { allCityLocations } from "@/data/locations";
import { projectsData } from "@/data/projects";
import { aiLabTools } from "@/data/ai-lab";
import { blogArticles } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const corePages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/locations", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/locations/pakistan", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/case-studies", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/ai-lab", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-of-service", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/cookie-policy", priority: 0.3, changeFrequency: "yearly" as const },
  ].map((entry) => ({
    url: `${baseUrl}${entry.path}`,
    lastModified: now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));

  const serviceHubRoutes = serviceHubs.map((hub) => ({
    url: `${baseUrl}/services/${hub.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const cityRoutes = allCityLocations.map((city) => ({
    url: `${baseUrl}/locations/${city.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const caseStudyRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/case-studies/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectRoutes = projectsData.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const labRoutes = aiLabTools.map((tool) => ({
    url: `${baseUrl}/ai-lab/${tool.slug}`,
    lastModified: new Date(tool.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...corePages,
    ...serviceHubRoutes,
    ...cityRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
    ...projectRoutes,
    ...labRoutes,
  ];
}
