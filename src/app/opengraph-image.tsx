import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Tampa electrician since 1992 | Scruggs Electric, Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("#1 Trusted Electrician in Tampa, FL");
}
