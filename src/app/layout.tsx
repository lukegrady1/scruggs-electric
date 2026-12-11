import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site.config";
import { theme } from "@/content/theme";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { RevealObserver } from "@/components/RevealObserver";
import { TopBar } from "@/components/TopBar";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";

/* Plus Jakarta Sans everywhere: heavy, friendly headlines (Fence Co. feel), crisp body text. */
const sans = Plus_Jakarta_Sans({
  variable: "--font-sans-family",
  subsets: ["latin"],
  display: "swap",
});

const description = `Licensed Tampa electrician since ${site.founded}. Panel upgrades, rewiring, knob-and-tube replacement, lighting and 4-point repairs. Call ${site.phone}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `Electrician in Tampa, FL | ${site.name}`, template: `%s | ${site.name}` },
  description,
  applicationName: site.name,
  robots: { index: true, follow: true },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: theme.maroon,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  /* The inline script adds the `js` class before paint so scroll reveals never hide content for visitors without JavaScript. */
  return (
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <TopBar />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <RevealObserver />
        <SiteAnalytics />
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
