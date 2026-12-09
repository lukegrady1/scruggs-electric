import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { QuoteButton, TextLink } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProcessSteps } from "@/components/ProcessSteps";
import { photos } from "@/content/photos";
import { alsoAvailable, services } from "@/content/services";
import { site } from "@/content/site.config";
import { webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const description = `Tampa electrical services: outdated panels, 4-point repairs, aluminum, knob-and-tube and cloth wiring, rewiring and more. Call ${site.phone}.`;

export const metadata: Metadata = pageMetadata({ title: "Electrical Services in Tampa, FL", description, path: "/services/" });

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ type: "CollectionPage", name: "Electrical services", description, path: "/services/" })} />
      <PageHero
        crumbs={[{ name: "Services", path: "/services/" }]}
        eyebrow="Our Services"
        title={
          <>
            Electrical services for Tampa <em>homes &amp; businesses.</em>
          </>
        }
        lead={`Services include, but aren’t limited to, outdated panel replacement, 4-point inspection repairs and aluminum, knob-and-tube and cloth wiring, backed by ${site.yearsLabel} years of work across Hillsborough and Pinellas.`}
        image={photos.about}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton size="lg" />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x space-y-20 lg:space-y-28">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`relative order-2 ${i % 2 ? "lg:order-2" : "lg:order-1"}`} data-reveal>
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  width={s.image.width}
                  height={s.image.height}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
                />
              </div>
              {/* Text first on phones; on desktop the photo alternates sides. */}
              <div className={`order-1 ${i % 2 ? "lg:order-1" : "lg:order-2"}`} data-reveal>
                <p className="eyebrow">0{i + 1}</p>
                <h2 className="h2 mt-3">{s.name}</h2>
                <p className="mt-4">{s.body[0]}</p>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {s.includes.slice(0, 4).map((x) => (
                    <li key={x} className="flex gap-2.5 text-[15.5px] font-semibold text-ink">
                      <Check aria-hidden size={20} strokeWidth={2.6} className="mt-0.5 shrink-0 text-accent" /> {x}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <TextLink href={`/services/${s.slug}/`}>More about {s.name.toLowerCase()}</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-20 lg:pb-24">
        <div className="container-x">
          <div className="rounded-3xl bg-bg-soft p-8 text-center sm:p-12" data-reveal>
            <h2 className="h3">We also handle</h2>
            <ul className="mt-5 flex flex-wrap justify-center gap-2.5">
              {alsoAvailable.map((a) => (
                <li key={a} className="chip">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <CTABand />
    </>
  );
}
