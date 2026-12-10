# Scruggs Electric — scruggselectric.com

Marketing site for Scruggs Electric II, LLC, a family-run electrical contractor in Seminole Heights, Tampa (since 1992).
Next.js 16 (App Router, static export) · Tailwind 4 · TypeScript · lucide-react. Agency: Grady Digital.

Design: layout from the Fynd preview mockup (fynnd.co/mockup/scruggs-electric-tampa), feel from fencecompanyofcolumbus.com,
colours from the Scruggs logo. Photos, logo, facts, FAQs and legal copy come from scruggselectric.com and scruggselectrictampa.com.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
npx serve out    # preview the export
```

## Where things live

| What | File |
|---|---|
| Every client fact (name, phone, address, hours, license, socials, rating, reviews) | `src/content/site.config.ts` |
| Services + service-page copy + per-service FAQs | `src/content/services.ts` |
| General FAQs (Home, Contact) | `src/content/faq.ts` |
| Service areas (from their Tampa site) | `src/content/areas.ts` |
| Named photos + gallery | `src/content/photos.ts` |
| Colours | `src/app/globals.css` (`:root` tokens) + `src/content/theme.ts` (OG/manifest) |
| JSON-LD (Electrician, Service, FAQPage, Breadcrumb…) | `src/lib/schema.ts` |
| Titles / descriptions / canonicals | `pageMetadata()` in each page, `src/lib/seo.ts` |

`grep -rn TODO src/content` lists every open item.

## Pages

`/`, `/services/`, `/services/[slug]/` (8 service landing pages), `/about/`, `/gallery/`, `/service-areas/`, `/contact/`,
`/privacy/`, `/terms/`, plus `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.webmanifest` and a generated OG image per route.

## Rules baked in

- **No invented facts.** Anything `"TODO"` or empty is hidden on the page and left out of the JSON-LD.
- Reviews are verbatim excerpts of real Google reviews ("…" marks a cut).
- Prices appear only where the client already publishes them (panel upgrades $1,500–$3,500).
- FAQ items marked `draft: true` stay hidden until confirmed.
- Images: WebP, ≤200 KB, ~2x display width, descriptive filenames in `public/images/` (static export skips the optimizer).

## Forms

Two GoHighLevel forms in the **Scruggs Electric sub-account** (location `VK0LKLVZt943Jy02IyMM`), created via the API in Dec 2026
and styled to match the site (Plus Jakarta Sans, cream fields, red pill button). See `src/components/GhlForm.tsx`.

| Where | GHL form | ID | Fields |
|---|---|---|---|
| Home hero | Website – Hero Quote Form | `AL2aOs3DPm30PHSNy3DJ` | name + phone, email + service (two columns), message; all required |
| `/contact/` | Website – Contact Form | `1se9NyMR6A46dL0JZKSD` | name, phone, email, property address, service needed, message (required) |

"Service needed" saves to the contact custom field `contact.service_needed`; the message saves to `contact.your_message`.
Fields, the thank-you message and styling are edited in GHL, not here. All "Get a Free Quote" buttons go to `/contact/#quote`.
No SMS consent on either form: Scruggs doesn't send automated texts. Add it back (with A2P wording) before turning any texting on.

## Deploy (Vercel)

Import the repo, set the env vars from `.env.example`, and make the primary domain the one in `site.domain`
(canonicals, sitemap and schema are built from it). `vercel.json` 301s the old WordPress/GHL URLs
(`/about-us`, `/contact-us`, `/privacy-policy`, `/terms-of-service`).
