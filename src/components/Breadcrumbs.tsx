import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, type Crumb } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

/* Visible "Home › Page" trail on dark page heroes + BreadcrumbList schema. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="mb-5 text-sm font-semibold text-on-dark-soft">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight aria-hidden size={14} className="opacity-60" />}
              {i < all.length - 1 ? (
                <Link href={c.path} className="hover:text-white">
                  {c.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-white">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
