import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { PRODUCT_PAGES } from "@/data/product-pages";
import { CHANNEL_PAGES } from "@/data/channels-pages";
import { SOLUTION_PAGES } from "@/data/solutions-pages";
import { getPublishedBlogPosts } from "@/data/blog-posts";
import { COMPARISON_PAGES } from "@/data/compare-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE_CONFIG.siteUrl;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/cpaas-platform`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    {
      url: `${base}/omnichannel-communication`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    { url: `${base}/business-messaging`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/product`, lastModified: now, changeFrequency: "weekly", priority: 0.95 },
    { url: `${base}/channels`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/solutions`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/resources`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/resources/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/resources/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/resources/glossary`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${base}/resources/help-center`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/compare`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/questions`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const productRoutes: MetadataRoute.Sitemap = Object.keys(PRODUCT_PAGES).map((slug) => ({
    url: `${base}/product/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const channelRoutes: MetadataRoute.Sitemap = Object.keys(CHANNEL_PAGES).map((slug) => ({
    url: `${base}/channels/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const solutionRoutes: MetadataRoute.Sitemap = Object.keys(SOLUTION_PAGES).map((slug) => ({
    url: `${base}/solutions/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getPublishedBlogPosts().map((post) => ({
    url: `${base}/resources/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const compareRoutes: MetadataRoute.Sitemap = COMPARISON_PAGES.map((cmp) => ({
    url: `${base}/compare/${cmp.slug}`,
    lastModified: new Date(cmp.lastReviewed),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...productRoutes,
    ...channelRoutes,
    ...solutionRoutes,
    ...compareRoutes,
    ...blogRoutes,
  ];
}
