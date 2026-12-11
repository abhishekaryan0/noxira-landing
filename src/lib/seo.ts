import type { Metadata } from "next";
import { SITE_CONFIG } from "./constants";

export interface PageMetadataInput {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

/**
 * Build consistent Next.js Metadata with self-referencing canonical,
 * Open Graph, and Twitter tags without duplicating the site suffix.
 */
export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  noindex = false,
}: PageMetadataInput): Metadata {
  const cleanTitle = title.replace(/\s*\|\s*Noxira\s*$/i, "").trim();
  const fullTitle = absoluteTitle ? title : `${cleanTitle} | ${SITE_CONFIG.name}`;
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "");

  return {
    title: absoluteTitle ? { absolute: title } : cleanTitle,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalPath,
      siteName: SITE_CONFIG.name,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: "/brand/noxira-logo.png",
          width: 887,
          height: 177,
          alt: `${SITE_CONFIG.name} – ${SITE_CONFIG.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/noxira-logo.png"],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/brand/noxira-logo.png`,
    description:
      "Noxira is an omnichannel business messaging and customer communication management platform that helps businesses manage customer conversations across connected messaging channels, collaborate with teams, and organize customer communication from a unified workspace.",
    contactPoint: {
      "@type": "ContactPoint",
      email: SITE_CONFIG.salesEmail,
      contactType: "sales",
    },
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.tagline,
  };
}

export function buildSoftwareApplicationSchema(input?: {
  name?: string;
  description?: string;
  url?: string;
  featureList?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: input?.name || "Noxira",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: input?.url || SITE_CONFIG.siteUrl,
    description:
      input?.description ||
      "Noxira is an omnichannel business messaging and customer communication management platform unifying WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, Website Live Chat, team routing, broadcasts, and analytics.",
    ...(input?.featureList && input.featureList.length > 0
      ? { featureList: input.featureList }
      : {}),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_CONFIG.siteUrl : `${SITE_CONFIG.siteUrl}${item.path}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(input: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: `${SITE_CONFIG.siteUrl}${input.path}`,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt || input.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.siteUrl}/brand/noxira-logo.png`,
      },
    },
  };
}
