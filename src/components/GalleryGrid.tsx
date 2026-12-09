import Image from "next/image";
import type { GalleryItem } from "@/content/photos";
import { delay } from "@/lib/reveal";

/*
  Masonry-style grid of real job photos. Tall tiles span two rows, wide tiles
  two columns; `grid-flow-dense` back-fills gaps so any count stays tidy.
*/
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <div className="grid grid-flow-dense auto-rows-[180px] grid-cols-2 gap-2.5 sm:auto-rows-[220px] sm:gap-4 lg:auto-rows-[240px] lg:grid-cols-4">
      {items.map((p, i) => (
        <figure
          key={p.src}
          className={`group relative overflow-hidden rounded-2xl bg-cream ${p.span === "tall" ? "row-span-2" : ""} ${p.span === "wide" ? "col-span-2" : ""}`}
          data-reveal
          style={delay(i % 4)}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes={p.span === "wide" ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 300px, 50vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={p.position ? { objectPosition: p.position } : undefined}
          />
          {p.caption && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgb(20_8_7/0.85)] to-transparent px-4 pt-10 pb-3.5 text-sm font-bold text-white">
              {p.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
