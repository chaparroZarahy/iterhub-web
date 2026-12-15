import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import type { SeoMetadataInput } from "@/types";

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;
const canonicalOrigin = `${siteConfig.url}/`;
const ogImageUrl = `${siteConfig.url}/opengraph-image.png`;
const ogImageAlt =
  "Ubuntec — Inteligencia artificial, comercio digital y financiación conectados";

export const baseViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#002060" },
    { media: "(prefers-color-scheme: dark)", color: "#071638" },
  ],
};

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.creator, url: canonicalOrigin }],
  creator: siteConfig.creator,
  publisher: siteConfig.name,
  category: "technology",
  alternates: {
    canonical: canonicalOrigin,
    languages: {
      "es-CO": canonicalOrigin,
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: canonicalOrigin,
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [
      {
        url: ogImageUrl,
        alt: ogImageAlt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function createMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: SeoMetadataInput = {}): Metadata {
  const resolvedTitle = title ?? defaultTitle;
  const resolvedDescription = description ?? siteConfig.description;
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteConfig.url}${normalizedPath}`;

  return {
    title,
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "es-CO": canonicalUrl,
      },
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
