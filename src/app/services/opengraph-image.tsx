import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Electrical services | Scruggs Electric, Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("Electrical services for Tampa homes & businesses");
}
