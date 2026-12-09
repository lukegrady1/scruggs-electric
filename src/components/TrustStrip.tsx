import Image from "next/image";
import { CalendarDays, HouseHeart, ShieldCheck, Tag } from "lucide-react";
import { site } from "@/content/site.config";

/* Five proof points directly under the hero. */
export function TrustStrip() {
  const items = [
    { icon: CalendarDays, title: `Since ${site.founded}`, sub: `${site.yearsLabel} years serving Tampa` },
    { icon: HouseHeart, title: "Family-Run", sub: `Based in ${site.neighborhood}` },
    { icon: ShieldCheck, title: "Licensed & Insured", sub: `FL #${site.license}` },
    { icon: Tag, title: "Upfront Pricing", sub: "Free, itemized quotes" },
  ];
  return (
    <section aria-label="Why Tampa trusts Scruggs Electric" className="border-b border-line bg-white">
      <div className="container-x grid grid-cols-2 lg:grid-cols-5">
        {items.map(({ icon: Icon, title, sub }, i) => (
          <div
            key={title}
            className={`flex items-center gap-3 px-2 py-5 sm:px-4 lg:py-7 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
          >
            <span className="icon-tile">
              <Icon aria-hidden size={22} strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <strong className="block text-[15px] leading-tight font-extrabold text-ink">{title}</strong>
              <span className="block text-[13px] leading-snug text-muted">{sub}</span>
            </span>
          </div>
        ))}
        <div className="col-span-2 flex items-center justify-center gap-3 border-t border-line px-2 py-5 sm:px-4 lg:col-span-1 lg:justify-start lg:border-t-0 lg:border-l lg:py-7">
          <span className="flex shrink-0">
            {site.badges.map((b, i) => (
              <Image key={b.src} src={b.src} alt={b.alt} width={44} height={44} className={`h-11 w-11 ${i ? "-ml-2.5" : ""}`} />
            ))}
          </span>
          <span>
            <strong className="block text-[15px] leading-tight font-extrabold text-ink">Voted Best</strong>
            <span className="block text-[13px] leading-snug text-muted">Nextdoor 2023 &amp; 2024</span>
          </span>
        </div>
      </div>
    </section>
  );
}
