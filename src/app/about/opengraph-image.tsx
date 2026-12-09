import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "About Scruggs Electric | Scruggs Electric, Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImage("Family-owned in Seminole Heights since 1992");
}
