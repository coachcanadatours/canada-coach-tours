import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = "/images/hero-motorcoach.jpg",
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const canonicalUrl = `${SITE_CONFIG.domain}${path === "/" ? "" : path}`;
  const ogImageUrl = image.startsWith("http") ? image : `${SITE_CONFIG.domain}${image}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-CA": canonicalUrl,
        "fr-CA": `${SITE_CONFIG.domain}/fr${path === "/" ? "" : path}`,
        "x-default": canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_CA",
      alternateLocale: ["fr_CA"],
      type,
      images: [
        {
          url: ogImageUrl,
          width: 1600,
          height: 900,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export function buildLocalBusinessSchema(options?: {
  city?: string;
  provinceCode?: string;
  lat?: number;
  lng?: number;
  urlPath?: string;
  description?: string;
}) {
  const url = `${SITE_CONFIG.domain}${options?.urlPath ?? ""}`;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "TravelAgency"],
    "@id": `${url}#localbusiness`,
    name: options?.city
      ? `${SITE_CONFIG.name} — ${options.city}`
      : SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url,
    telephone: "+1-888-412-6224",
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.domain}/images/hero-motorcoach.jpg`,
    priceRange: "$$ - $$$ (CAD)",
    currenciesAccepted: "CAD",
    paymentAccepted: "Credit Card, Corporate Invoice, EFT, Interac",
    areaServed: options?.city
      ? {
          "@type": "City",
          name: options.city,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: options.provinceCode ?? "CA",
          },
        }
      : {
          "@type": "Country",
          name: "Canada",
        },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.headquarters.streetAddress,
      addressLocality: options?.city ?? SITE_CONFIG.headquarters.addressLocality,
      addressRegion: options?.provinceCode ?? SITE_CONFIG.headquarters.addressRegion,
      postalCode: SITE_CONFIG.headquarters.postalCode,
      addressCountry: "CA",
    },
    ...(options?.lat && options?.lng
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: options.lat,
            longitude: options.lng,
          },
        }
      : {}),
    description:
      options?.description ??
      "Canada's premier private charter bus, luxury motorcoach, minibus, and executive Sprinter rental company serving Toronto, Montreal, Vancouver, Calgary, Ottawa, and nationwide.",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE_CONFIG.rating.value,
      reviewCount: SITE_CONFIG.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    availableLanguage: ["English", "French"],
  };
}

export function buildServiceSchema({
  name,
  description,
  urlPath,
  areaServed = "Canada",
  priceRange = "$145 – $2,550 CAD",
}: {
  name: string;
  description: string;
  urlPath: string;
  areaServed?: string;
  priceRange?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: "Charter Bus & Motorcoach Transportation",
    description,
    url: `${SITE_CONFIG.domain}${urlPath}`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      telephone: "+1-888-412-6224",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: SITE_CONFIG.rating.value,
        reviewCount: SITE_CONFIG.rating.count,
      },
    },
    areaServed: {
      "@type": "Place",
      name: areaServed,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "CAD",
      description: priceRange,
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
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

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildArticleSchema({
  title,
  description,
  urlPath,
  image,
  datePublished,
  dateModified,
  authorName,
}: {
  title: string;
  description: string;
  urlPath: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: `${SITE_CONFIG.domain}${image}`,
    datePublished,
    dateModified,
    inLanguage: "en-CA",
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.domain}${urlPath}`,
    },
  };
}
