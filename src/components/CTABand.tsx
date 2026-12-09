import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { photos } from "@/content/photos";
import { site } from "@/content/site.config";
import { phone, telHref } from "@/lib/site";
import { QuoteButton } from "./Button";

/*
  Closing call-to-action on every page: job photo under a deep maroon wash,
  checklist and the phone number big, quote button. (The form itself lives
  in the home hero and on /contact/ so the GHL script loads only there.)
*/
export function CTABand({ title = "Need an electrician you can trust? Let’s talk." }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden text-white">
      <Image src={photos.cta.src} alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_40%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(61_6_6/0.96),rgb(61_6_6/0.88)_55%,rgb(61_6_6/0.72))]" />
      <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
        <div data-reveal>
          <p className="eyebrow !text-[#ffb3a9]">Ready When You Are</p>
          <h2 className="h2 mt-4 !text-white">{title}</h2>
          <p className="lead mt-5 max-w-xl text-[#f0dcd6]">
            Whether it&rsquo;s a breaker that keeps tripping, an insurance deadline or a full rewire, call us or request a quote and we&rsquo;ll walk you
            through it.
          </p>
          <ul className="mt-7 grid gap-3 text-[17px] font-bold sm:grid-cols-3">
            {["Quick, reliable service", "Transparent pricing", `Local since ${site.founded}`].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <CircleCheck aria-hidden size={24} /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-start gap-5 lg:items-end" data-reveal>
          {phone && (
            <a href={telHref(phone)} className="flex flex-col lg:items-end">
              <span className="text-sm font-bold text-[#e7c9c2]">Call us today</span>
              <span className="text-[2.4rem] leading-tight font-extrabold tracking-tight sm:text-[2.75rem]">{phone}</span>
            </a>
          )}
          <QuoteButton variant="white" size="lg" />
        </div>
      </div>
    </section>
  );
}
