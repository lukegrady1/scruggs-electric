import { Clock, Mail, MapPin, ShieldCheck } from "lucide-react";
import { site } from "@/content/site.config";
import { email } from "@/lib/site";

/* Thin maroon bar above the header: hours, neighborhood, license, email. */
export function TopBar() {
  return (
    <div className="bg-maroon-deep text-[13.5px] text-[#f1dcd4]">
      <div className="container-x flex min-h-10 items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden size={15} className="text-accent-bright" /> {site.hoursSummary}
          </span>
          <span className="hidden items-center gap-1.5 sm:inline-flex">
            <MapPin aria-hidden size={15} className="text-accent-bright" /> {site.neighborhood}, Tampa
          </span>
        </div>
        <div className="hidden items-center gap-5 md:flex">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck aria-hidden size={15} className="text-accent-bright" /> FL License #{site.license}
          </span>
          {email && (
            <a href={`mailto:${email}`} className="inline-flex items-center gap-1.5 font-bold text-white hover:underline">
              <Mail aria-hidden size={15} className="text-accent-bright" /> {email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
