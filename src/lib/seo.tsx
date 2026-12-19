import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page metadata built from site.ts so every page gets title, description and OG tags. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const ogImage = image ?? site.seo.ogImage;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.brand.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: ogImage, width: 1200, height: 630, alt: site.brand.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

/** schema.org ExerciseGym (a LocalBusiness subtype) generated from site.ts. */
export function gymJsonLd() {
  const c = site.contact;
  return {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${site.seo.domain}/#gym`,
    name: site.brand.name,
    description: site.seo.description,
    url: site.seo.domain,
    image: site.seo.ogImage,
    telephone: c.phone,
    ...(c.email ? { email: c.email } : {}),
    priceRange: site.seo.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.street,
      addressLocality: c.locality,
      addressRegion: c.region,
      postalCode: c.postalCode,
      addressCountry: c.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
    hasMap: c.mapLink,
    openingHoursSpecification: site.hours.flatMap((h) =>
      h.schema.map((s) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: s.days,
        opens: s.opens,
        closes: s.closes,
      })),
    ),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: site.rating.value,
      reviewCount: site.rating.count,
      bestRating: 5,
    },
    sameAs: Object.values(c.socials).filter(Boolean),
    makesOffer: site.plans.map((p) => ({
      "@type": "Offer",
      name: `${p.name} membership`,
      price: p.price,
      priceCurrency: "INR",
    })),
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
