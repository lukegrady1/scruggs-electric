"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { nav, phone, site, telHref } from "@/lib/site";
import { QuoteButton } from "./Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href);
}

/*
  Sticky white header (Fence Co. pattern): logo left, links, phone + red
  quote pill right. Gains a hairline + shadow once the page scrolls.
  On a phone: logo, round call button, menu.
*/
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-[border-color,box-shadow] duration-200 ${
        scrolled ? "border-line shadow-[0_6px_24px_rgb(30_18_17/0.06)]" : "border-transparent"
      }`}
    >
      <div className="container-x flex h-[90px] items-center gap-6 sm:h-[100px]">
        <Link href="/" aria-label={`${site.name} home`} className="shrink-0 rounded-lg">
          <Logo priority className="h-[70px] sm:h-[78px]" />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-lg px-4 py-2.5 text-[17px] font-bold transition-colors ${
                      active ? "bg-bg-soft text-maroon" : "text-ink-soft hover:bg-bg-soft hover:text-maroon"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-3 lg:ml-2 xl:gap-5">
          {phone && (
            <a href={telHref(phone)} className="flex items-center gap-2.5 font-extrabold text-ink" aria-label={`Call ${phone}`}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white">
                <Phone aria-hidden size={19} strokeWidth={2.2} />
              </span>
              <span className="hidden text-xl xl:inline">{phone}</span>
            </a>
          )}
          <QuoteButton arrow={false} className="max-md:!hidden" />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
