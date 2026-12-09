import { House, ShieldCheck, Tag, Zap } from "lucide-react";
import { site } from "@/content/site.config";
import { delay } from "@/lib/reveal";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  { icon: ShieldCheck, title: "Licensed, Bonded & Insured", text: `Fully licensed in Florida (#${site.license}) with comprehensive liability coverage for your peace of mind.` },
  { icon: House, title: "Historic Home Experts", text: "Old wiring, quirky panels, plaster walls. We’ve spent decades working on Tampa’s older homes." },
  { icon: Tag, title: "Fair, Upfront Pricing", text: "Free, itemized quotes with no hidden fees. You’ll know exactly what you’re paying before we start." },
  { icon: Zap, title: "Fast & Responsive", text: "Same-day service calls for urgent repairs, Monday–Friday, and consults scheduled within 24–48 hours." },
];

export function WhyChoose({ soft = true }: { soft?: boolean }) {
  return (
    <section className={`section ${soft ? "bg-bg-soft" : ""}`}>
      <div className="container-x">
        <SectionHeading eyebrow="Why Choose Us" title="The electrician Tampa families have trusted for decades." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="card p-8 text-center" data-reveal style={delay(i)}>
              <span className="icon-dot mx-auto mb-5">
                <Icon aria-hidden size={28} strokeWidth={2} />
              </span>
              <h3 className="h3">{title}</h3>
              <p className="mt-2.5 text-[15px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
