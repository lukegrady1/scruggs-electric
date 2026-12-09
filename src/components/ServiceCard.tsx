import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/content/services";
import { delay } from "@/lib/reveal";

/* Photo-topped service card (Fence Co. pattern) linking to the service page. */
export function ServiceCard({ service, index = 0, tag }: { service: Service; index?: number; tag?: string }) {
  return (
    <Link href={`/services/${service.slug}/`} className="card card-hover group flex flex-col overflow-hidden" data-reveal style={delay(index % 3)}>
      <div className="relative aspect-[16/10.5] overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {tag && (
          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold tracking-wide text-maroon uppercase">{tag}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <h3 className="h3">{service.name}</h3>
        <p className="text-[15.5px]">{service.short}</p>
        <span className="text-link mt-auto pt-2 text-[15px]">
          Learn more <ArrowRight aria-hidden size={16} strokeWidth={2.4} className="arrow" />
        </span>
      </div>
    </Link>
  );
}
