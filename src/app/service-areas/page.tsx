import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { CallButton, QuoteButton } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { areaGroups } from "@/content/areas";
import { photos } from "@/content/photos";
import { site } from "@/content/site.config";
import { webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { addressLines, phone, telHref } from "@/lib/site";
import { delay } from "@/lib/reveal";

const description = `Scruggs Electric serves all of Hillsborough & Pinellas: Tampa, St. Petersburg, Clearwater, Brandon, Riverview and more. Call ${site.phone}.`;

export const metadata: Metadata = pageMetadata({ title: "Service Areas | Electrician in Tampa Bay", description, path: "/service-areas/" });

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ name: "Service areas", description, path: "/service-areas/" })} />
      <PageHero
        crumbs={[{ name: "Service Areas", path: "/service-areas/" }]}
        eyebrow="Service Areas"
        title={
          <>
            Serving all of <em>Hillsborough &amp; Pinellas.</em>
          </>
        }
        lead={`From our shop in ${site.neighborhood} we cover the entire Tampa Bay region, from historic Tampa neighborhoods to the Pinellas beaches.`}
        image={photos.hero}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton size="lg" />
          <CallButton variant="light" size="lg" />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-10">
            {areaGroups.map((g, gi) => (
              <div key={g.county} data-reveal style={delay(gi)}>
                <h2 className="h3">{g.county}</h2>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {g.places.map((p) => (
                    <li key={p} className={`chip ${p === site.neighborhood ? "!border-accent !bg-accent !text-white" : ""}`}>
                      <MapPin aria-hidden size={16} className={p === site.neighborhood ? "text-white" : "text-accent"} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {phone && (
              <p className="rounded-2xl bg-cream p-6 text-ink" data-reveal>
                <strong>Don&rsquo;t see your city?</strong> We&rsquo;re always expanding across the greater Tampa Bay region. Call{" "}
                <a href={telHref(phone)} className="prose-link">
                  {phone}
                </a>{" "}
                and we&rsquo;ll let you know if we can help.
              </p>
            )}
          </div>
          <div className="space-y-5 lg:sticky lg:top-32" data-reveal>
            <MapEmbed className="aspect-square !border-line" />
            <div className="card p-6">
              <h2 className="text-lg font-extrabold text-ink">Office</h2>
              <p className="mt-1.5">
                {addressLines[0]}, {addressLines[1]}
              </p>
              <p className="mt-1 text-sm text-muted">{site.hoursSummary}</p>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
