import { ExternalLink } from "lucide-react";
import { mapQuery } from "@/lib/site";

/* Lazy Google Map of the shop. Renders nothing until the address is known. */
export function MapEmbed({ className = "aspect-[4/3]", title = "Scruggs Electric on Google Maps" }: { className?: string; title?: string }) {
  if (!mapQuery) return null;
  return (
    <div className={`relative overflow-hidden rounded-[1.25rem] border-[6px] border-white/10 bg-bg-soft ${className}`}>
      <iframe
        title={title}
        src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-sm absolute right-3 bottom-3 bg-white text-ink shadow-lift hover:bg-cream"
      >
        Open in Google Maps <ExternalLink aria-hidden size={15} />
      </a>
    </div>
  );
}
