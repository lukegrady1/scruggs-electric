"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { phone, quoteHref, telHref } from "@/lib/site";

/*
  Phones only (<768px): Call + Free Quote pinned to the bottom once the
  visitor scrolls past the hero. Most electrician leads call from a phone.
*/
export function MobileActionBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div aria-hidden className="h-[76px] md:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgb(30_18_17/0.08)] backdrop-blur-md transition-transform duration-300 md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
        aria-hidden={!show}
        inert={!show}
      >
        <div className="flex gap-2.5">
          {phone && (
            <a href={telHref(phone)} className="btn btn-secondary flex-1 !px-3">
              <Phone aria-hidden size={18} strokeWidth={2.2} /> Call Now
            </a>
          )}
          <a href={quoteHref} className="btn btn-primary flex-1 !px-3">
            Free Quote
          </a>
        </div>
      </div>
    </>
  );
}
