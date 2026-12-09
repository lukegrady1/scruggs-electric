import Link from "next/link";
import { Clock, House, Mail, MapPin, Phone, Star } from "lucide-react";
import { site } from "@/content/site.config";
import { services } from "@/content/services";
import { addressLines, directionsUrl, email, isSet, legalNav, nav, phone, socialLinks, telHref } from "@/lib/site";
import { FacebookIcon, GoogleG, InstagramIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const socialIcon = (name: string) => {
  if (name === "Facebook") return <FacebookIcon />;
  if (name === "Instagram") return <InstagramIcon />;
  // Plain wordmark rather than the BBB torch logo (their trademark, licensed to accredited businesses only).
  if (name === "BBB") return <span className="text-[11px] font-extrabold tracking-tight">BBB</span>;
  if (name === "Google") return <GoogleG size={18} />;
  if (name === "Nextdoor") return <House aria-hidden size={18} />;
  return <span className="text-xs font-bold">{name[0]}</span>;
};

/* Near-black footer: brand + socials, services, company links, contact. */
export function Footer() {
  const linkCls = "transition-colors hover:text-white";

  return (
    <footer className="bg-darker text-[15px] text-[#cdbdb8]">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_1.2fr] lg:gap-12 lg:py-20">
        <div>
          <Link href="/" aria-label={`${site.name} home`} className="inline-flex rounded-2xl bg-white px-4 py-3">
            <Logo className="h-16" />
          </Link>
          <p className="mt-5 max-w-sm">
            Tampa&rsquo;s trusted electrical contractor since {site.founded}. Family-run and headquartered in {site.neighborhood},
            serving Hillsborough &amp; Pinellas Counties.
          </p>
          {socialLinks.length > 0 && (
            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {socialLinks.map(([name, url]) => (
                <li key={name}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${name}`}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent"
                  >
                    {socialIcon(name)}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Services">
          <h2 className="mb-4 text-base font-extrabold text-white">Services</h2>
          <ul className="space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className={linkCls}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="mb-4 text-base font-extrabold text-white">Company</h2>
          <ul className="space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
            {isSet(site.social.googleReview) && (
              <li>
                <a href={site.social.googleReview} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${linkCls}`}>
                  <Star aria-hidden size={14} /> Leave a review
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-base font-extrabold text-white">Contact</h2>
          <address className="space-y-3 not-italic">
            {phone && (
              <a href={telHref(phone)} className={`flex items-start gap-2.5 font-bold text-white ${linkCls}`}>
                <Phone aria-hidden size={18} className="mt-0.5 shrink-0 text-accent-bright" /> {phone}
              </a>
            )}
            {email && (
              <a href={`mailto:${email}`} className={`flex items-start gap-2.5 break-all ${linkCls}`}>
                <Mail aria-hidden size={18} className="mt-0.5 shrink-0 text-accent-bright" /> {email}
              </a>
            )}
            {addressLines.length > 0 && (
              <a href={directionsUrl ?? "#"} target="_blank" rel="noopener noreferrer" className={`flex items-start gap-2.5 ${linkCls}`}>
                <MapPin aria-hidden size={18} className="mt-0.5 shrink-0 text-accent-bright" />
                <span>
                  {addressLines[0]}
                  <br />
                  {addressLines[1]}
                </span>
              </a>
            )}
            <p className="flex items-start gap-2.5">
              <Clock aria-hidden size={18} className="mt-0.5 shrink-0 text-accent-bright" /> {site.hoursSummary}
            </p>
          </address>
        </div>
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[13.5px] text-[#9c8a85] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved. · FL License #{site.license}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
