import { published } from "@/content/faq";
import type { FaqItem } from "@/content/services";
import { faqSchema } from "@/lib/schema";
import { CallButton } from "./Button";
import { FAQ } from "./FAQ";
import { JsonLd } from "./JsonLd";

/* Sticky intro left, accordion right. Emits FAQPage JSON-LD for what it shows. */
export function FaqSection({ items, title = "Common questions.", soft = false }: { items: FaqItem[]; title?: string; soft?: boolean }) {
  const list = published(items);
  if (list.length === 0) return null;
  return (
    <section className={`section ${soft ? "bg-bg-soft" : ""}`} id="faq">
      <JsonLd data={faqSchema(list)} />
      <div className="container-x grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-4">{title}</h2>
          <p className="mt-4 mb-7">Don&rsquo;t see your question here? Our team is happy to talk it through. No pressure, just straight answers.</p>
          <CallButton variant="primary" />
        </div>
        <div data-reveal>
          <FAQ items={list} />
        </div>
      </div>
    </section>
  );
}
