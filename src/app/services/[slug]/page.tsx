import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Check, CircleDollarSign } from "lucide-react";
import { CallButton, QuoteButton } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { ServiceCard } from "@/components/ServiceCard";
import { getService, services } from "@/content/services";
import { site } from "@/content/site.config";
import { serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}/` });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}/`;
  const related = s.related.map(getService).filter((x) => x !== undefined);

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.h1, serviceType: s.name, description: s.metaDescription, path, image: s.image })} />
      <PageHero
        crumbs={[
          { name: "Services", path: "/services/" },
          { name: s.name, path },
        ]}
        eyebrow={s.name}
        title={s.h1}
        lead={s.short}
        image={s.image}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <QuoteButton size="lg" />
          <CallButton variant="light" size="lg" />
        </div>
      </PageHero>

      <section className="section">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div className="space-y-4 text-[17px]" data-reveal>
              {s.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            {s.sections?.map((sec) =>
              sec.sub ? (
                <div key={sec.h} className="mt-5 border-l-[3px] border-accent pl-5" data-reveal>
                  <h3 className="text-lg font-extrabold text-ink">{sec.h}</h3>
                  {sec.p.map((p) => (
                    <p key={p.slice(0, 24)} className="mt-1.5 text-[16.5px]">
                      {p}
                    </p>
                  ))}
                </div>
              ) : (
                <div key={sec.h} className="mt-10" data-reveal>
                  <h2 className="h3">{sec.h}</h2>
                  <div className="mt-3 space-y-4 text-[17px]">
                    {sec.p.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </div>
              ),
            )}

            <h2 className="h2 mt-12" data-reveal>
              What we handle
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2" data-reveal>
              {s.includes.map((x) => (
                <li key={x} className="flex gap-3 rounded-2xl border border-line bg-white p-4 font-semibold text-ink">
                  <Check aria-hidden size={20} strokeWidth={2.6} className="mt-0.5 shrink-0 text-accent" /> {x}
                </li>
              ))}
            </ul>

            {s.priceNote && (
              <div className="mt-10 flex gap-4 rounded-2xl bg-cream p-6" data-reveal>
                <CircleDollarSign aria-hidden size={28} className="shrink-0 text-maroon" />
                <div>
                  <h2 className="text-lg font-extrabold text-ink">What does it cost?</h2>
                  <p className="mt-1.5">{s.priceNote}</p>
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32">
            <Image
              src={s.image.src}
              alt={s.image.alt}
              width={s.image.width}
              height={s.image.height}
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
              data-reveal
            />
            <div className="card p-7" data-reveal>
              <h2 className="flex items-center gap-2.5 text-lg font-extrabold text-ink">
                <AlertTriangle aria-hidden size={22} className="text-accent" /> Signs you need this
              </h2>
              <ul className="mt-4 space-y-2.5">
                {s.signs.map((x) => (
                  <li key={x} className="flex gap-2.5 text-[15.5px]">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> {x}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-2.5">
                <QuoteButton className="w-full" />
                <CallButton className="w-full" />
              </div>
              <p className="mt-4 text-center text-[13px] text-muted">
                Licensed &amp; insured · FL #{site.license} · {site.hoursSummary}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Reviews />
      <FaqSection items={s.faq} title={`${s.name}: common questions.`} />

      {related.length > 0 && (
        <section className="section bg-bg-soft">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
              <h2 className="h2">Related services</h2>
              <Link href="/services/" className="text-link">
                All services
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {related.map((r, i) => (
                <ServiceCard key={r.slug} service={r} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
    </>
  );
}
