import { site } from "@/content/site.config";
import { schemaCities } from "@/content/areas";
import { published } from "@/content/faq";
import { photos } from "@/content/photos";
import type { FaqItem, Photo } from "@/content/services";
import { services } from "@/content/services";
import { city, email, hasAddress, isSet, mapQuery, phone, region, siteUrl, socialLinks } from "./site";

/*
  JSON-LD builders. Everything is derived from site.config.ts, and any field
  that is still TODO/empty is omitted entirely: placeholder values must never
  reach the structured data.

  Entities are linked by @id so Google reads one connected graph:
  Electrician (#business) ← founder → Person (#dennis)
  Electrician → hasOfferCatalog → Service (/services/<slug>/#service)
  WebSite / WebPage → publisher / about → Electrician
*/

export const businessId = `${siteUrl}/#business`;
export const founderId = `${siteUrl}/#dennis`;
export const websiteId = `${siteUrl}/#website`;
export const serviceId = (path: string) => `${siteUrl}${path}#service`;

const abs = (src: string) => (src.startsWith("http") ? src : `${siteUrl}${src}`);

/** Drop undefined / empty arrays / empty objects so the output stays clean. */
function clean<T>(obj: T): T {
  if (Array.isArray(obj)) return obj.map(clean).filter((v) => v !== undefined) as T;
  if (obj && typeof obj === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      const c = clean(v);
      if (c === undefined || c === null || c === "") continue;
      if (Array.isArray(c) && c.length === 0) continue;
      out[k] = c;
    }
    return out as T;
  }
  return obj;
}

const areaServed = () => [
  ...site.counties.map((name) => ({ "@type": "AdministrativeArea", name: `${name}, FL` })),
  ...schemaCities.map((name) => ({ "@type": "City", name: `${name}, FL` })),
];

/*
  Google's image metadata check wants creator as an inline Organization or
  Person (a bare {"@id"} reference reads as an invalid type), plus credit,
  copyright and licence fields. Every photo on the site is the business's own;
  the terms page holds the intellectual-property terms, contact is where to ask.
*/
function imageObject(p: Photo) {
  if (!p.src) return undefined;
  return clean({
    "@type": "ImageObject",
    contentUrl: abs(p.src),
    url: abs(p.src),
    caption: p.alt,
    width: p.width,
    height: p.height,
    creator: { "@type": "Organization", "@id": businessId, name: site.name, url: siteUrl },
    copyrightHolder: { "@type": "Organization", "@id": businessId, name: site.name },
    creditText: site.name,
    copyrightNotice: `© ${site.legalName}`,
    license: `${siteUrl}/terms/`,
    acquireLicensePage: `${siteUrl}/contact/`,
  });
}

export function businessSchema() {
  const a = site.address;
  return clean({
    "@context": "https://schema.org",
    "@type": "Electrician",
    "@id": businessId,
    name: site.name,
    legalName: site.legalName,
    alternateName: site.legalName,
    slogan: site.tagline,
    description: `Family-run electrical contractor in ${site.neighborhood}, ${city ?? "Tampa"}, serving Hillsborough and Pinellas Counties since ${site.founded}. Outdated panel replacement, 4-point inspection repairs, aluminum, knob-and-tube and cloth wiring, whole-house rewiring, troubleshooting and lighting.`,
    url: siteUrl,
    logo: isSet(site.logo) ? abs("/images/scruggs-electric-logo.png") : undefined,
    image: [...new Set([photos.heroCrew.src, photos.team.src, photos.teamFamilies.src, photos.crewGroup.src, ...services.map((s) => s.image.src)])].map(abs),
    telephone: phone ?? undefined,
    email: email ?? undefined,
    foundingDate: String(site.founded),
    priceRange: "$$",
    currenciesAccepted: "USD",
    knowsAbout: ["Outdated electrical panel replacement", "Federal Pacific and Zinsco panels", "Florida 4-point inspection electrical repairs", "Aluminum wiring repair", "Knob-and-tube wiring replacement", "Cloth wiring replacement", "Whole-house rewiring", "Electrical troubleshooting and repair", "Lighting installation"],
    contactPoint: phone
      ? {
          "@type": "ContactPoint",
          telephone: phone,
          email: email ?? undefined,
          contactType: "customer service",
          areaServed: "US-FL",
          availableLanguage: "English",
        }
      : undefined,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `Florida Certified Electrical Contractor #${site.license}`,
      recognizedBy: { "@type": "Organization", name: "Florida Department of Business and Professional Regulation" },
    },
    address: hasAddress
      ? {
          "@type": "PostalAddress",
          streetAddress: a.street,
          addressLocality: city,
          addressRegion: region ?? undefined,
          postalCode: isSet(a.postal) ? a.postal : undefined,
          addressCountry: a.country,
        }
      : undefined,
    geo: site.geo.lat != null && site.geo.lng != null ? { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng } : undefined,
    hasMap: mapQuery ? `https://www.google.com/maps/search/?api=1&query=${mapQuery}` : undefined,
    openingHoursSpecification: site.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close })),
    areaServed: areaServed(),
    sameAs: socialLinks.map(([, url]) => url),
    founder: { "@type": "Person", "@id": founderId, name: site.owner },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Electrical services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": serviceId(`/services/${s.slug}/`), name: s.name },
      })),
    },
    ...reviewSchema(),
  });
}

/** AggregateRating from the Google profile + the featured named reviews. */
function reviewSchema() {
  const r = site.rating;
  if (!r || !r.count) return {};
  return {
    aggregateRating: { "@type": "AggregateRating", ratingValue: r.value.toFixed(1), reviewCount: r.count, bestRating: 5 },
    review: site.reviews
      .filter((x) => typeof x.rating === "number")
      .map((x) => ({
        "@type": "Review",
        author: { "@type": "Person", name: x.name },
        reviewBody: x.text,
        reviewRating: { "@type": "Rating", ratingValue: x.rating, bestRating: 5 },
      })),
  };
}

export function founderSchema() {
  return clean({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": founderId,
    name: site.owner,
    jobTitle: site.ownerTitle,
    description: `${site.owner} grew up in Tampa, earned a degree in Electronics and founded Scruggs Electric in ${site.founded}.`,
    worksFor: { "@id": businessId },
    url: `${siteUrl}/about/`,
    knowsAbout: ["Outdated electrical panel replacement", "Federal Pacific and Zinsco panels", "Florida 4-point inspection electrical repairs", "Aluminum wiring repair", "Knob-and-tube wiring replacement", "Cloth wiring replacement", "Whole-house rewiring", "Electrical troubleshooting and repair", "Lighting installation"],
  });
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: siteUrl,
    inLanguage: "en-US",
    publisher: { "@id": businessId },
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; description: string; path: string; image?: Photo }) {
  return clean({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId(opts.path),
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${siteUrl}${opts.path}`,
    image: opts.image ? imageObject(opts.image) : undefined,
    provider: { "@id": businessId },
    areaServed: areaServed(),
  });
}

/** WebPage subtypes (AboutPage, ContactPage, CollectionPage…) tied back to the site and business. */
export function webPageSchema(opts: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  return clean({
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${siteUrl}${opts.path}#webpage`,
    name: opts.name,
    description: opts.description,
    url: `${siteUrl}${opts.path}`,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
  });
}

export function imageGallerySchema(opts: { name: string; description: string; path: string; images: Photo[] }) {
  return clean({
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${siteUrl}${opts.path}#gallery`,
    name: opts.name,
    description: opts.description,
    url: `${siteUrl}${opts.path}`,
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    associatedMedia: opts.images.map(imageObject),
  });
}

export function faqSchema(items: FaqItem[]) {
  const list = published(items);
  if (list.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${siteUrl}${c.path}` })),
  };
}
