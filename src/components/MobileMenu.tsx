"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/content/services";
import { nav, site } from "@/lib/site";
import { CallButton, QuoteButton } from "./Button";
import { Logo } from "./Logo";

/*
  Full-screen menu, Quote + Call pinned at the bottom. The Services item
  opens already expanded to list every service (one tap to any service page);
  its chevron collapses it. Portalled to <body>:
  the header's backdrop-blur makes it the containing block for fixed
  children, which would otherwise trap this panel inside the header bar.
*/
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const toggle = toggleRef.current;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden size={28} strokeWidth={2} />
      </button>

      {open &&
        createPortal(
          <div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            tabIndex={-1}
            className="fixed inset-0 z-[60] flex flex-col bg-white outline-none lg:hidden"
          >
            <div className="border-b border-line">
              <div className="container-x flex h-[90px] items-center justify-between sm:h-[100px]">
                <Link href="/" onClick={() => setOpen(false)} aria-label={`${site.name} home`} className="shrink-0 rounded-lg">
                  <Logo className="h-[70px] sm:h-[78px]" />
                </Link>
                <button type="button" className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink" aria-label="Close menu" onClick={() => setOpen(false)}>
                  <X aria-hidden size={28} strokeWidth={2} />
                </button>
              </div>
            </div>
            <nav aria-label="Mobile" className="container-x flex-1 overflow-y-auto pt-2">
              <ul>
                {[{ href: "/", label: "Home" }, ...nav].map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  const linkCls = `block py-4 text-[24px] font-extrabold tracking-tight ${active ? "text-accent" : "text-ink"}`;
                  if (item.href === "/services/") {
                    return (
                      <li key={item.href} className="border-b border-line">
                        <div className="flex items-center justify-between gap-3">
                          <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={`${linkCls} flex-1`}>
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-ink"
                            aria-expanded={servicesOpen}
                            aria-controls="mobile-services"
                            aria-label={servicesOpen ? "Hide services" : "Show services"}
                            onClick={() => setServicesOpen((v) => !v)}
                          >
                            <ChevronDown aria-hidden size={24} strokeWidth={2.4} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                          </button>
                        </div>
                        {servicesOpen && (
                          <ul id="mobile-services" className="mb-4 ml-1 space-y-0.5 border-l-2 border-accent/30 pl-4">
                            {services.map((sv) => {
                              const href = `/services/${sv.slug}/`;
                              const here = pathname === href;
                              return (
                                <li key={sv.slug}>
                                  <Link
                                    href={href}
                                    aria-current={here ? "page" : undefined}
                                    className={`block py-2 text-[17px] font-bold ${here ? "text-accent" : "text-ink-soft"}`}
                                  >
                                    {sv.name}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  }
                  return (
                    <li key={item.href} className="border-b border-line">
                      <Link href={item.href} aria-current={active ? "page" : undefined} className={linkCls}>
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="container-x flex flex-col gap-3 pt-4 pb-[max(24px,env(safe-area-inset-bottom))]">
              <QuoteButton size="lg" className="w-full" />
              <CallButton size="lg" className="w-full" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
