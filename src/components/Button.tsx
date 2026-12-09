import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { phone, quoteHref, telHref } from "@/lib/site";

type Variant = "primary" | "secondary" | "light" | "white";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  className?: string;
  icon?: React.ReactNode;
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

export function Button({ href, children, variant = "primary", size = "md", arrow = false, className = "", icon }: Props) {
  const cls = `btn btn-${variant} ${size !== "md" ? `btn-${size}` : ""} ${className}`;
  const inner = (
    <>
      {icon}
      {children}
      {arrow && <ArrowRight aria-hidden size={18} strokeWidth={2.4} className="arrow" />}
    </>
  );
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  if (href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function QuoteButton({ label = "Get a Free Quote", variant = "primary", size = "md", className = "", arrow = true }: { label?: string; variant?: Variant; size?: "sm" | "md" | "lg"; className?: string; arrow?: boolean }) {
  return (
    <Button href={quoteHref} variant={variant} size={size} arrow={arrow} className={className}>
      {label}
    </Button>
  );
}

export function CallButton({ variant = "secondary", size = "md", className = "", label }: { variant?: Variant; size?: "sm" | "md" | "lg"; className?: string; label?: string }) {
  if (!phone) return null;
  return (
    <Button href={telHref(phone)} variant={variant} size={size} className={className} icon={<Phone aria-hidden size={18} strokeWidth={2.2} />}>
      {label ?? `Call ${phone}`}
    </Button>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`text-link ${className}`}>
      {children}
      <ArrowRight aria-hidden size={16} strokeWidth={2.4} className="arrow" />
    </Link>
  );
}
