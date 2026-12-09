"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/*
  Phones and small tablets: reviews sit in one horizontal, swipeable row with
  prev/next arrows and a counter. From md up it becomes the bento grid
  (featured review spans two columns).
*/
export function ReviewTrack({ children, count }: { children: ReactNode; count: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const slides = Array.from(el.children) as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      slides.forEach((s, i) => {
        if (Math.abs(s.offsetLeft + s.offsetWidth / 2 - center) < Math.abs(slides[best].offsetLeft + slides[best].offsetWidth / 2 - center)) best = i;
      });
      setIndex(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (to: number) => {
    const el = track.current;
    const slide = el?.children[Math.max(0, Math.min(count - 1, to))] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: "smooth" });
  };

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-white text-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="mt-11" data-reveal>
      <div
        ref={track}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
        tabIndex={0}
        className="-mx-[1.125rem] flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[1.125rem] px-[1.125rem] pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-6 flex items-center justify-center gap-5 md:hidden">
        <button type="button" className={arrow} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous review">
          <ChevronLeft aria-hidden size={22} strokeWidth={2.4} />
        </button>
        <span className="min-w-14 text-center text-[15px] font-bold text-ink" aria-live="polite">
          {index + 1} / {count}
        </span>
        <button type="button" className={arrow} onClick={() => go(index + 1)} disabled={index === count - 1} aria-label="Next review">
          <ChevronRight aria-hidden size={22} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}
