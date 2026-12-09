import Image from "next/image";
import type { Photo } from "@/content/services";
import type { Crumb } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Inner-page header: job photo under a dark maroon wash, breadcrumbs, H1,
 * lead and optional actions. Same treatment as the home hero, shorter.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  imagePosition = "50% 35%",
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  image?: Photo;
  imagePosition?: string; // CSS object-position for the background photo
  children?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden">
      {image && (
        <Image src={image.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: imagePosition }} />
      )}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(25_8_7/0.94)_0%,rgb(25_8_7/0.82)_50%,rgb(25_8_7/0.6)_100%)]" />
      <div className="container-x py-16 sm:py-20 lg:py-24">
        <Breadcrumbs items={crumbs} />
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className={`h1 ${eyebrow ? "mt-4" : ""}`}>{title}</h1>
          {lead && <div className="lead mt-5 max-w-2xl text-[#f0e3df]">{lead}</div>}
          {children}
        </div>
      </div>
    </section>
  );
}
