import Image from "next/image";
import { site } from "@/content/site.config";

/*
  The Scruggs Electric badge logo (public/images/scruggs-electric-logo.webp,
  353×289, transparent). "ELECTRIC" is dark maroon, so on dark surfaces the
  logo sits on a white pill (see Footer).
*/
export function Logo({ className = "h-14 sm:h-16", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={site.logo}
      alt={`${site.name} logo`}
      width={353}
      height={289}
      priority={priority}
      sizes="100px"
      className={`w-auto ${className}`}
    />
  );
}
