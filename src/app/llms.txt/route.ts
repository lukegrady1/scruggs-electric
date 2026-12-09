import { areaGroups } from "@/content/areas";
import { generalFaq, published } from "@/content/faq";
import { services } from "@/content/services";
import { addressLines, email, phone, site, siteUrl, socialLinks } from "@/lib/site";

// /llms.txt (llmstxt.org): a plain-markdown summary of the business for AI
// assistants and AI search. Built from site.config.ts and the content files,
// like the pages and the schema; TODO/empty values are skipped the same way.
export const dynamic = "force-static";

const url = (path: string) => `${siteUrl}${path}`;

export function GET() {
  const faqs = published([...generalFaq, ...services.flatMap((s) => s.faq)]);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.legalName} is a family-run electrical contractor headquartered in ${site.neighborhood}, Tampa, FL, serving Hillsborough and Pinellas Counties since ${site.founded}. Specialties: outdated panel replacement (Federal Pacific, Zinsco and other uninsurable panels), Florida 4-point inspection electrical repairs, aluminum, knob-and-tube and cloth wiring, whole-house rewiring, troubleshooting and lighting.`,
    "",
    "## Business details",
    "",
    `- Name: ${site.name} (${site.legalName})`,
    `- Founder: ${site.owner}`,
    `- Founded: ${site.founded}`,
    `- Florida electrical contractor license: ${site.license}`,
    ...(addressLines.length ? [`- Address: ${addressLines.join(", ")}`] : []),
    ...(phone ? [`- Phone: ${phone}`] : []),
    ...(email ? [`- Email: ${email}`] : []),
    `- Hours: ${site.hoursSummary}. Same-day service calls for urgent repairs during business hours.`,
    `- Google rating: ${site.rating.value.toFixed(1)} from ${site.rating.count} reviews`,
    "- Warranty: 1-year labor warranty plus manufacturer warranties on parts",
    ...socialLinks.map(([name, href]) => `- ${name}: ${href}`),
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.name}](${url(`/services/${s.slug}/`)}): ${s.short}`),
    "",
    "## Service areas",
    "",
    ...areaGroups.map((g) => `- ${g.county}: ${g.places.join(", ")}`),
    "",
    ...(faqs.length ? ["## Frequently asked questions", "", ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""])] : []),
    "## Pages",
    "",
    `- [Home](${url("/")})`,
    `- [Services](${url("/services/")})`,
    `- [About](${url("/about/")})`,
    `- [Our work](${url("/gallery/")})`,
    `- [Service areas](${url("/service-areas/")})`,
    `- [Contact and free quote](${url("/contact/")})`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
