"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/content/services";
import { linkPhones } from "@/components/PhoneText";

/* Accordion. Draft items are filtered out by the caller (see published()). */
export function FAQ({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btn = `${base}-q${i}`;
        const panel = `${base}-a${i}`;
        return (
          <div key={item.q} className={`rounded-2xl border bg-white transition-shadow ${isOpen ? "border-transparent shadow-lift" : "border-line"}`}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left text-[17px] font-extrabold text-ink"
              >
                {item.q}
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-[transform,background-color,color] duration-300 ${
                    isOpen ? "rotate-45 bg-accent text-white" : "bg-cream text-maroon"
                  }`}
                >
                  <Plus size={16} strokeWidth={2.6} />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} hidden={!isOpen} className="px-6 pb-6">
              <p>{linkPhones(item.a)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
