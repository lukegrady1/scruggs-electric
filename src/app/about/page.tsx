import type { Metadata } from "next";
import Image from "next/image";
import { Award, House, MapPin, ShieldCheck } from "lucide-react";
import { Button, QuoteButton } from "@/components/Button";
import { CTABand } from "@/components/CTABand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reviews } from "@/components/Reviews";
import { WhyChoose } from "@/components/WhyChoose";
import { photos, teamGallery } from "@/content/photos";
import { site } from "@/content/site.config";
import { founderSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { isSet } from "@/lib/site";

const description = `Family-run since ${site.founded}, Scruggs Electric has served Tampa from Seminole Heights for 30+ years. Meet the team. Call ${site.phone}.`;

export const metadata: Metadata = pageMetadata({ title: "About Scruggs Electric | Tampa Since 1992", absolute: true, description, path: "/about/" });

export default function AboutPage() {
  const facts = [
    { icon: Award, value: String(site.founded), label: "Year founded" },
    { icon: MapPin, value: "30+", label: `Years in ${site.neighborhood}` },
    { icon: House, value: "Family", label: "Run since day one" },
    { icon: ShieldCheck, value: `#${site.license}`, label: "FL electrical license" },
  ];

  return (
    <>
      <JsonLd data={[webPageSchema({ type: "AboutPage", name: `About ${site.name}`, description, path: "/about/" }), founderSchema()]} />
      <PageHero
        crumbs={[{ name: "About", path: "/about/" }]}
        eyebrow="About Us"
        title={
          <>
            Lighting up Tampa Bay <em>since {site.founded}.</em>
          </>
        }
        lead={`For more than three decades, ${site.legalName} has been a trusted pillar of the Tampa Bay community, and your neighbors in the heart of ${site.neighborhood}.`}
        image={photos.teamFamilies}
        imagePosition="50% 72%"
      />

      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-18">
          <div data-reveal>
            <p className="eyebrow">Our Story</p>
            <h2 className="h2 mt-4">A Tampa kid who built a Tampa company.</h2>
            <div className="mt-6 space-y-4 text-[17px]">
              <p>
                Founder {site.owner} grew up in Tampa, earned a degree in Electronics from technical school and started the business in {site.founded}.
                Headquartered in historic {site.neighborhood} for over 30 years, Scruggs Electric is a proud family-run business that neighbors
                frequently recommend on Nextdoor for transparent pricing and efficient storm damage recovery.
              </p>
              <p>
                Our roots in Tampa go far beyond business. We&rsquo;re committed to delivering exceptional service while keeping competitive pricing a
                cornerstone of our promise to you. Our work spans residential, commercial and industrial projects across Hillsborough and Pinellas
                Counties.
              </p>
              <p>
                Over the years we&rsquo;ve become specialists in the jobs older Tampa homes need most: rewires, service upgrades, panel changes and 4-point
                inspection remediation, along with knob-and-tube, aluminum and cloth wiring replacement.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <QuoteButton />
              <Button href="/services/" variant="secondary">
                Our services
              </Button>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none" data-reveal>
            {/* Logo sits in the clear band between the badge (top left) and the crew photo (bottom right). */}
            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-3xl bg-cream px-6 pt-[16%] pb-[34%] shadow-lg">
              {/* Source logo is 353px wide, so cap it there to keep it crisp. */}
              <Image src={site.logo} alt={`${site.name} logo`} width={353} height={289} sizes="353px" className="h-auto w-[62%] max-w-[353px]" />
            </div>
            <Image
              src={photos.crewGroup.src}
              alt={photos.crewGroup.alt}
              width={photos.crewGroup.width}
              height={photos.crewGroup.height}
              sizes="340px"
              className="absolute -right-2 -bottom-6 aspect-[4/3] w-[58%] rounded-[1.25rem] border-[6px] border-white object-cover object-[50%_25%] shadow-lg sm:-right-7 sm:-bottom-7"
            />
            <div className="absolute top-6 -left-2 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-lg sm:top-8 sm:-left-6 sm:p-4">
              {site.badges.map((b) => (
                <Image key={b.src} src={b.src} alt={b.alt} width={56} height={56} className="h-14 w-14" />
              ))}
              <span className="text-sm font-bold text-ink">
                Nextdoor
                <br />
                Neighborhood Favorite
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {facts.map(({ icon: Icon, value, label }) => (
              <div key={label} className="card p-6" data-reveal>
                <Icon aria-hidden size={26} className="text-accent" />
                <dd className="mt-3 text-[1.6rem] leading-tight font-extrabold break-words text-maroon sm:text-[1.9rem]">{value}</dd>
                <dt className="mt-1 text-sm font-semibold text-muted">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section on-dark">
        <div className="container-x max-w-3xl text-center" data-reveal>
          <p className="eyebrow justify-center">The Team</p>
          <h2 className="h2 mt-4">The people customers ask for by name.</h2>
          <p className="lead mt-5">
            {site.team.slice(0, -1).join(", ")} and {site.team.at(-1)}: reviews mention our crew by name for a reason. Responsive, honest and genuinely
            invested in getting your job right.
          </p>
          {isSet(site.social.facebook) && (
            <div className="mt-8">
              <Button href={site.social.facebook} variant="light">
                Follow us on Facebook
              </Button>
            </div>
          )}
        </div>
        <div className="container-x mt-12 lg:mt-14">
          <GalleryGrid items={teamGallery} />
        </div>
      </section>

      <WhyChoose soft={false} />
      <Reviews />
      <CTABand />
    </>
  );
}
