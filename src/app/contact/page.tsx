import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { QuoteCard } from "@/components/QuoteCard";
import { generalFaq } from "@/content/faq";
import { photos } from "@/content/photos";
import { site } from "@/content/site.config";
import { webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { addressLines, directionsUrl, email, formatTime, phone, telHref } from "@/lib/site";

const description = `Request a free electrical quote from Scruggs Electric in Tampa. Same-day service calls Mon–Fri. Call ${site.phone} or send us a message today.`;

export const metadata: Metadata = pageMetadata({ title: "Contact Us | Free Electrical Quote in Tampa", description, path: "/contact/" });

export default function ContactPage() {
  const rows = [
    phone && { icon: Phone, label: "Call or text", value: phone, href: telHref(phone) },
    email && { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    addressLines.length && { icon: MapPin, label: "Visit", value: addressLines.join(", "), href: directionsUrl ?? undefined },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string }[];

  return (
    <>
      <JsonLd data={webPageSchema({ type: "ContactPage", name: `Contact ${site.name}`, description, path: "/contact/" })} />
      <PageHero
        crumbs={[{ name: "Contact", path: "/contact/" }]}
        eyebrow="Contact Us"
        title={
          <>
            Get your <em>free quote.</em>
          </>
        }
        lead="Ready to start your next project or need a repair? Get in touch for prompt service and clear answers."
        image={photos.cta}
      />

      <section className="section bg-bg-soft">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="space-y-6" data-reveal>
            <div>
              <p className="eyebrow">Reach Us</p>
              <h2 className="h2 mt-4">We&rsquo;re here to help.</h2>
              <p className="mt-4">
                Fill out the form and we&rsquo;ll get back to you fast. For urgent repairs during business hours, calling is quickest.
              </p>
            </div>
            <ul className="space-y-3">
              {rows.map(({ icon: Icon, label, value, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="card card-hover flex items-center gap-4 p-5"
                  >
                    <span className="icon-tile">
                      <Icon aria-hidden size={22} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-bold tracking-wide text-muted uppercase">{label}</span>
                      <span className="block font-extrabold break-words text-ink">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="card p-5">
              <h3 className="flex items-center gap-2.5 font-extrabold text-ink">
                <Clock aria-hidden size={20} className="text-accent" /> Business hours
              </h3>
              <dl className="mt-3 space-y-1.5 text-[15px]">
                {site.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt>{h.day}</dt>
                    <dd className="font-semibold text-ink">
                      {formatTime(h.open)} – {formatTime(h.close)}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4">
                  <dt>Saturday – Sunday</dt>
                  <dd className="text-muted">Closed</dd>
                </div>
              </dl>
            </div>
          </div>
          {/* Form first on phones, right column on desktop. */}
          <div className="order-first lg:order-none" data-reveal>
            <QuoteCard id="quote" form="contact" title="Send us a message" sub="Tell us about your project and we’ll get back to you, usually within minutes during business hours." />
          </div>
        </div>
      </section>

      <section className="section pt-0 bg-bg-soft">
        <div className="container-x">
          <MapEmbed className="aspect-[4/3] !border-line sm:aspect-[21/9]" />
        </div>
      </section>

      <FaqSection items={generalFaq} />
    </>
  );
}
