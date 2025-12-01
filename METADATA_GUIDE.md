# Metadata Guide

This guide explains how to properly use Next.js metadata exports in the EDDS Web Portal.

## Overview

The project uses Next.js 13+ App Router metadata API for SEO optimization. All metadata is centrally managed through `/src/config/metadata.ts`.

## Centralized Metadata Configuration

The metadata configuration file (`/src/config/metadata.ts`) exports:

- **`defaultMetadata`** - Default site-wide metadata
- **`notFoundMetadata`** - Metadata for 404 pages
- **`errorMetadata`** - Metadata for error pages
- **`generatePageMetadata()`** - Helper function for custom page metadata
- **`siteConfig`** - Site configuration object

## Using Metadata in Pages

### Server Components (Recommended)

For server components, export metadata directly:

```typescript
import type { Metadata } from "next";
import { generatePageMetadata } from "@/config/metadata";

export const metadata: Metadata = generatePageMetadata(
  "Page Title",
  "Page description for SEO",
  "/custom-og-image.png" // Optional
);

export default function Page() {
  return <div>Your page content</div>;
}
```

### Dynamic Metadata

For pages with dynamic content:

```typescript
import type { Metadata } from "next";

type Props = {
  params: { id: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Fetch data
  const data = await fetchData(params.id);

  return {
    title: data.title,
    description: data.description,
    openGraph: {
      title: data.title,
      description: data.description,
      images: [data.image],
    },
  };
}

export default function Page({ params }: Props) {
  return <div>Your page content</div>;
}
```

### Client Components

Client components (using `"use client"`) **cannot** export metadata. Handle this in one of these ways:

#### Option 1: Parent Layout (Recommended)
Add metadata to the parent `layout.tsx`:

```typescript
// app/dashboard/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your dashboard overview",
};

export default function DashboardLayout({ children }) {
  return <div>{children}</div>;
}
```

#### Option 2: Use Head Component (Not Recommended)
Only for special cases where layout metadata isn't sufficient.

## SEO Files

### Robots.txt (`/src/app/robots.ts`)

Generated dynamically to control search engine crawling:

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*", "/dashboard/*", "/admin/*"],
      },
    ],
    sitemap: "https://edds-portal.com/sitemap.xml",
  };
}
```

### Sitemap (`/src/app/sitemap.ts`)

Auto-generated sitemap for search engines:

```typescript
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://edds-portal.com",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    // Add more pages...
  ];
}
```

### Web App Manifest (`/src/app/manifest.ts`)

PWA configuration:

```typescript
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EDDS Web Portal",
    short_name: "EDDS",
    description: "Electronic Document Delivery System",
    start_url: "/",
    display: "standalone",
    // ... more config
  };
}
```

## Best Practices

### 1. Always Set Page Titles

```typescript
export const metadata: Metadata = {
  title: "Specific Page Title", // Specific page title
  // Uses template from defaultMetadata: "Specific Page Title | EDDS Web Portal"
};
```

### 2. Include Descriptions

```typescript
export const metadata: Metadata = {
  title: "About Us",
  description: "Learn more about EDDS and our mission to simplify document management.",
};
```

### 3. Use Open Graph Images

```typescript
export const metadata: Metadata = {
  title: "Product Page",
  openGraph: {
    images: ["/products/product-123.png"],
  },
};
```

### 4. Block Indexing When Needed

For pages that shouldn't be indexed:

```typescript
export const metadata: Metadata = {
  title: "Admin Panel",
  robots: {
    index: false,
    follow: false,
  },
};
```

## Common Patterns

### Landing Pages

```typescript
import { generatePageMetadata } from "@/config/metadata";

export const metadata = generatePageMetadata(
  "Welcome to EDDS",
  "Secure electronic document delivery made simple",
  "/landing-hero.png"
);
```

### Dashboard Pages

```typescript
// In layout.tsx
export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false }, // Don't index authenticated pages
};
```

### Error Pages

Error pages (not-found.tsx, error.tsx) are client components and use metadata from the parent layout or are configured in the metadata config file.

## Environment Variables

Set your production URL in `.env`:

```bash
NEXT_PUBLIC_SITE_URL=https://edds-portal.com
```

This is used for:
- Canonical URLs
- Open Graph URLs
- Sitemap generation
- Robots.txt

## Verification

### During Development

Check the `<head>` section in DevTools to verify metadata:

```html
<head>
  <title>Page Title | EDDS Web Portal</title>
  <meta name="description" content="..." />
  <meta property="og:title" content="..." />
  <!-- etc -->
</head>
```

### Testing SEO

Use these tools:
- [Google Search Console](https://search.google.com/search-console)
- [Open Graph Debugger](https://www.opengraph.xyz/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## Troubleshooting

### Metadata Not Showing

1. **Check if component is server component** - Remove `"use client"` if possible
2. **Check parent layout** - Metadata might be overridden
3. **Clear Next.js cache** - Run `rm -rf .next && npm run dev`

### Duplicate Titles

If you see duplicate titles, check that child pages aren't setting both `title` and `title.default`.

### Missing Images

Ensure image paths are:
- Absolute URLs for external images
- Root-relative paths for local images (`/og-image.png`)
- Properly sized (1200x630 for Open Graph)

## Resources

- [Next.js Metadata API](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Cards](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
