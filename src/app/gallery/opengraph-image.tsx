import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Our work | Scruggs Electric, Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("Real jobs, real Tampa homes");
}
