import type { Metadata } from "next";
import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { AreasBand } from "@/components/AreasBand";
import { GoogleG, Stars } from "@/components/BrandIcons";
import { Button, CallButton, QuoteButton, TextLink } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { FaqSection } from "@/components/FaqSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { ProcessSteps } from "@/components/ProcessSteps";
import { QuoteCard } from "@/components/QuoteCard";
import { Reviews } from "@/components/Reviews";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TrustStrip } from "@/components/TrustStrip";
import { WhyChoose } from "@/components/WhyChoose";
import { generalFaq } from "@/content/faq";
import { homeGallery, photos } from "@/content/photos";
import { alsoAvailable, services } from "@/content/services";
import { site } from "@/content/site.config";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `Electrician in Tampa, FL | ${site.name}`,
  absolute: true,
  shareTitle: `${site.name} in Tampa, FL`,
  description: `Tampa electrician since ${site.founded}: panel upgrades, rewiring, knob-and-tube, lighting and 4-point repairs. Licensed & insured. Call ${site.phone}.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Hero: crew photo, headline left, GHL quote form right (mockup layout) */}
      {/*
        Desktop: the crew photo fills the hero behind a dark overlay.
        Phones/tablets: a tall narrow background would only show two or three of
        the eight people, so the whole photo sits as a rounded image under the
        headline and description instead.
      */}
      <section className="on-dark relative isolate overflow-hidden bg-[#190807]">
        <Image src={photos.heroCrew.src} alt="" fill priority sizes="100vw" className="-z-20 hidden object-cover object-[50%_22%] lg:block" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden bg-[linear-gradient(0deg,rgb(25_8_7/0.5),transparent_40%),linear-gradient(90deg,rgb(25_8_7/0.93)_0%,rgb(25_8_7/0.8)_45%,rgb(25_8_7/0.5)_100%)] lg:block"
        />
        <div className="container-x grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-2 pr-4 pl-2 text-[14.5px] font-bold text-white backdrop-blur">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white">
                <GoogleG size={15} />
              </span>
              {site.rating.value.toFixed(1)} <Stars /> {site.rating.count} Google reviews
            </span>
            <h1 className="h1 mt-6">
              <em>#1 Trusted</em> Electrician in Tampa, FL
            </h1>
            <p className="lead mt-6 max-w-[560px] text-[#f0e3df] sm:text-[1.2rem]">
              <strong className="font-extrabold text-white">Serving Tampa since {site.founded}.</strong> Family-owned and based in {site.neighborhood}, Scruggs Electric handles panel upgrades, rewiring, lighting and 4-point inspection repairs
              for homes and businesses across Tampa Bay. Clear pricing, careful work.
            </p>
            <div className="relative mt-7 aspect-[6/5] w-full max-w-[640px] overflow-hidden rounded-2xl border border-white/15 shadow-[0_18px_40px_rgb(0_0_0/0.35)] lg:hidden">
              <Image src={photos.heroCrew.src} alt={photos.heroCrew.alt} fill priority sizes="(min-width: 1024px) 1px, (min-width: 640px) 640px, 100vw" className="object-cover object-[50%_30%]" />
            </div>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <CallButton variant="primary" size="lg" />
              <Button href="/services/" variant="light" size="lg">
                See Our Services
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-bold text-white">
              {["Licensed & insured", "Same-day service calls", "Free, upfront quotes"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CircleCheck aria-hidden size={20} className="text-accent-bright" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <QuoteCard id="quote" form="hero" title="Get a free quote" sub="Tell us what’s going on and we’ll get right back to you." />
        </div>
      </section>

      <TrustStrip />

      {/* Services */}
      <section className="section bg-bg-soft" id="services">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Services"
            title="From old wiring to new panels, we’ve got you covered."
            intro={
              <p>
                Our specialty is the work other electricians shy away from: outdated panels, 4-point inspection repairs, aluminum, knob-and-tube and
                cloth wiring, and full rewires. Historic Tampa bungalow or brand-new build, it&rsquo;s done safely and up to code.
              </p>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} tag={i === 0 ? "Most requested" : undefined} />
            ))}
          </div>
          <ul className="mt-11 flex flex-wrap justify-center gap-2.5" aria-label="Also available" data-reveal>
            {alsoAvailable.map((a) => (
              <li key={a} className="chip">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessSteps />

      {/* About teaser */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-18">
          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none" data-reveal>
            <Image
              src={photos.about.src}
              alt={photos.about.alt}
              width={photos.about.width}
              height={photos.about.height}
              sizes="(min-width: 1024px) 560px, 90vw"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lg"
            />
            <Image
              src={photos.teamPorch.src}
              alt={photos.teamPorch.alt}
              width={photos.teamPorch.width}
              height={photos.teamPorch.height}
              sizes="320px"
              className="absolute -right-2 -bottom-6 aspect-[4/3] w-[58%] rounded-[1.25rem] border-[6px] border-white object-cover shadow-lg sm:-right-7 sm:-bottom-7"
            />
            <div className="absolute top-8 -left-1.5 rounded-2xl bg-accent px-5 py-4 text-center text-white shadow-[0_16px_40px_rgb(212_42_30/0.35)] sm:-left-6">
              <strong className="block text-[2.5rem] leading-none font-extrabold">{site.founded}</strong>
              <span className="text-[13px] font-bold tracking-wide">FAMILY OWNED</span>
            </div>
          </div>
          <div data-reveal>
            <p className="eyebrow">About Scruggs Electric</p>
            <h2 className="h2 mt-4">Your neighbors in {site.neighborhood} for over 30 years.</h2>
            <p className="mt-5">
              Founder {site.owner} grew up in Tampa, earned his degree in Electronics and started Scruggs Electric in {site.founded}. Decades later
              we&rsquo;re still headquartered in historic {site.neighborhood}, and still the crew neighbors recommend on Nextdoor for transparent pricing
              and dependable work.
            </p>
            <p className="mt-4">
              We know Tampa homes inside and out, from 1920s bungalows with knob-and-tube wiring to brand-new builds and commercial storefronts. Whatever
              the job, we take the time to explain your options and get it done right.
            </p>
            <dl className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                [`${site.yearsLabel}`, "Years in business"],
                [`${site.rating.value.toFixed(1)}★`, "Google rating"],
                ["1-Year", "Labor warranty"],
              ].map(([v, l]) => (
                <div key={l} className="rounded-2xl border border-line bg-bg-soft px-4 py-4">
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-[1.6rem] leading-tight font-extrabold text-maroon sm:text-[1.85rem]">{v}</dd>
                  <dd className="text-[13px] font-semibold text-muted">{l}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <QuoteButton />
              <TextLink href="/about/">Our story</TextLink>
            </div>
          </div>
        </div>
      </section>

      <WhyChoose />

      {/* Recent work */}
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Our Work" title="Recent jobs around Tampa Bay." intro={<p>Real photos from real Scruggs jobs, from panel changes to custom lighting.</p>} />
          <div className="mt-12">
            <GalleryGrid items={homeGallery} />
          </div>
          <div className="mt-10 text-center" data-reveal>
            <Button href="/gallery/" variant="secondary" arrow>
              See more of our work
            </Button>
          </div>
        </div>
      </section>

      <Reviews />
      <AreasBand />
      <FaqSection items={generalFaq} />
      <CTABand />
    </>
  );
}
