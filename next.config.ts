import type { NextConfig } from "next";

/*
  Fully static export, same as the other Grady Digital client sites. Vercel
  (or any static host) serves `out/`. The quote form is a GoHighLevel iframe
  (src/components/GhlForm.tsx), so there is no server runtime to maintain.

  The 16.5 scaffold turns on cacheComponents / partialPrefetching. They're
  left off here: this site is plain build-time HTML, and Cache Components
  would reject the `dynamic = "force-static"` metadata routes (sitemap,
  robots, llms.txt, OG images) a static export needs.

  Images: static export cannot use the on-demand optimizer, so WebP files
  (about 2x their display width, ≤200 KB) go straight into public/images.
*/
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
