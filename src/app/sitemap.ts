import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";
import { projects } from "@/content/projects";

const BASE_URL = "https://yanivp.vercel.app"; // עדכן כשיהיה domain אמיתי

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/about",
    "/experience",
    "/skills",
    "/projects",
    "/certifications",
    "/blog",
    "/lab",
    "/now",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${BASE_URL}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = getAllPosts().map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
