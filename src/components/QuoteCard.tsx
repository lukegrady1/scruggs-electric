import { Phone } from "lucide-react";
import { phone, telHref } from "@/lib/site";
import { GhlForm, type GhlFormKey } from "./GhlForm";

/* White card that frames a GHL form (home hero, contact page) and supplies its heading. */
export function QuoteCard({ form, title, sub, id }: { form: GhlFormKey; title?: string; sub?: string; id?: string }) {
  return (
    <div id={id} className="relative rounded-[1.375rem] bg-white p-6 text-ink-soft shadow-lg sm:p-8">
      <span aria-hidden className="absolute inset-x-8 top-0 h-[5px] rounded-b-md bg-gradient-to-r from-maroon to-accent" />
      {title && <h2 className="text-[1.6rem] leading-tight font-extrabold tracking-tight text-ink">{title}</h2>}
      {sub && <p className="mt-1.5 text-[15px] text-muted">{sub}</p>}
      <div className={`-mx-2.5 ${title || sub ? "mt-4" : "mt-1"}`}>
        <GhlForm form={form} />
      </div>
      {phone && (
        <p className="mt-3 flex items-center justify-center gap-2 border-t border-line pt-4 text-[15px]">
          <Phone aria-hidden size={16} className="text-accent" /> Prefer to talk?{" "}
          <a href={telHref(phone)} className="font-extrabold text-ink hover:text-accent">
            {phone}
          </a>
        </p>
      )}
    </div>
  );
}
