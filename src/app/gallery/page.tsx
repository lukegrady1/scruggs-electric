import type { Metadata } from "next";
import { CTABand } from "@/components/CTABand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { gallery, photos, teamGallery } from "@/content/photos";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/content/site.config";
import { imageGallerySchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const description = `Photos of real Scruggs Electric jobs in Tampa: panel changes, rewires, knob-and-tube, chandeliers and LED lighting. Free quotes at ${site.phone}.`;

export const metadata: Metadata = pageMetadata({ title: "Our Work | Tampa Electrical Projects", description, path: "/gallery/" });

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={imageGallerySchema({ name: "Scruggs Electric project photos", description, path: "/gallery/", images: [...gallery, ...teamGallery] })} />
      <PageHero
        crumbs={[{ name: "Our Work", path: "/gallery/" }]}
        eyebrow="Our Work"
        title={
          <>
            Real jobs, <em>real Tampa homes.</em>
          </>
        }
        lead="Panel changes, rewires, historic wiring, custom lighting and more, photographed on the job by our crew."
        image={photos.cta}
      />
      <section className="section">
        <div className="container-x">
          <GalleryGrid items={gallery} />
        </div>
      </section>
      <section className="section bg-bg-soft">
        <div className="container-x">
          <SectionHeading
            eyebrow="Meet the Crew"
            title="The people behind the work."
            intro={<p>Family-run since {site.founded}, and the same faces you&rsquo;ll see at your door.</p>}
          />
          <div className="mt-12">
            <GalleryGrid items={teamGallery} />
          </div>
        </div>
      </section>
      <CTABand title="Have a project like these? Let’s talk." />
    </>
  );
}
