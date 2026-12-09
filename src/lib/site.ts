import { site } from "@/content/site.config";

/** True when a config value has real content (not "TODO", not empty). */
export function isSet(v: unknown): v is string {
  return typeof v === "string" && v.trim() !== "" && !/^TODO\b/i.test(v.trim());
}

export const siteUrl = site.domain.replace(/\/$/, "");

const a = site.address;
export const city = isSet(a.city) ? a.city : null;
export const region = isSet(a.region) ? a.region : null;
export const hasAddress = isSet(a.street) && !!city;
export const phone = isSet(site.phone) ? site.phone : null;
export const email = isSet(site.email) ? site.email : null;

export function telHref(p: string) {
  const digits = p.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("+") ? digits : `+1${digits}`}`;
}

export const addressLines = hasAddress
  ? [a.street, `${city}${region ? `, ${region}` : ""}${isSet(a.postal) ? ` ${a.postal}` : ""}`]
  : [];

export const mapQuery = hasAddress ? encodeURIComponent(`${site.name}, ${addressLines.join(", ")}`) : null;
export const directionsUrl = hasAddress
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressLines.join(", "))}`
  : null;

/** Every "Get a Free Quote" button goes here. */
export const quoteHref = "/contact/#quote";

export const socialLinks = (
  [
    ["Facebook", site.social.facebook],
    ["Nextdoor", site.social.nextdoor],
    ["Google", site.social.googleBusiness],
    ["Yelp", site.social.yelp],
    ["Instagram", site.social.instagram],
    ["BBB", site.social.bbb],
  ] as const
).filter(([, url]) => isSet(url)) as unknown as [string, string][];

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/about/", label: "About" },
  { href: "/gallery/", label: "Our Work" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/contact/", label: "Contact" },
];

export const legalNav = [
  { href: "/privacy/", label: "Privacy Policy" },
  { href: "/terms/", label: "Terms of Service" },
];

/** Years in business, computed so it never goes stale. */
export const yearsInBusiness = new Date().getFullYear() - site.founded;

/** "07:00" → "7am", "17:30" → "5:30pm" */
export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hr = h % 12 || 12;
  return `${hr}${m ? `:${String(m).padStart(2, "0")}` : ""}${suffix}`;
}

export { site };
