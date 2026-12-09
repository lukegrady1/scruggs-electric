import { getService, services } from "@/content/services";
import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = "Scruggs Electric service in Tampa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return ogImage(getService(slug)?.h1);
}
