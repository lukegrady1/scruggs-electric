import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Get a free quote | Scruggs Electric, Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("Get your free electrical quote");
}
