import { MapPin } from "lucide-react";
import { featuredAreas } from "@/content/areas";
import { site } from "@/content/site.config";
import { phone, telHref } from "@/lib/site";
import { TextLink } from "./Button";
import { MapEmbed } from "./MapEmbed";

/* Dark service-area band (Fence Co. pattern): pin chips left, map right. */
export function AreasBand() {
  return (
    <section className="section on-dark" id="areas">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
        <div data-reveal>
          <p className="eyebrow">Service Areas</p>
          <h2 className="h2 mt-4">Proudly serving Hillsborough &amp; Pinellas.</h2>
          <p className="lead mt-5">
            From our home base in {site.neighborhood} to St. Petersburg and beyond, Scruggs Electric brings trusted electrical work to the whole Tampa Bay region.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {featuredAreas.map((a, i) => (
              <li
                key={a}
                className={`inline-flex items-center gap-2 rounded-full border py-2 pr-4 pl-2.5 text-[15px] font-bold text-white ${
                  i === 0 ? "border-accent bg-accent" : "border-white/15 bg-white/[0.07]"
                }`}
              >
                <MapPin aria-hidden size={18} className={i === 0 ? "text-white" : "text-accent-bright"} /> {a}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
            <TextLink href="/service-areas/" className="!text-accent-bright">
              See all service areas
            </TextLink>
            {phone && (
              <span>
                Don&rsquo;t see your city?{" "}
                <a href={telHref(phone)} className="font-extrabold text-white underline underline-offset-4">
                  Call {phone}
                </a>
              </span>
            )}
          </div>
        </div>
        <div data-reveal>
          <MapEmbed className="aspect-square sm:aspect-[1/0.9]" />
        </div>
      </div>
    </section>
  );
}
