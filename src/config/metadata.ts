import type { Metadata } from "next";

const siteConfig = {
  name: "EDDS Web Portal",
  description: "Secure and efficient direct debit service",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://app.edds.com",
  ogImage: "/og-image.png",
  keywords: [
    "document management",
    "electronic delivery",
    "EDDS",
    "secure documents",
    "portal",
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: "eTranzact International",
    },
  ],
  creator: "eTranzact International",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const notFoundMetadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you're looking for could not be found.",
  robots: {
    index: false,
    follow: false,
  },
};

export const errorMetadata: Metadata = {
  title: "Error - Something Went Wrong",
  description: "An unexpected error has occurred. Please try again later.",
  robots: {
    index: false,
    follow: false,
  },
};

export function generatePageMetadata(
  title: string,
  description?: string,
  image?: string
): Metadata {
  return {
    title,
    description: description || siteConfig.description,
    openGraph: {
      title,
      description: description || siteConfig.description,
      images: image ? [image] : [siteConfig.ogImage],
    },
    twitter: {
      title,
      description: description || siteConfig.description,
      images: image ? [image] : [siteConfig.ogImage],
    },
  };
}

export { siteConfig };
