/*
  Named page photos and the gallery. All are real Scruggs Electric job and team photos
  from the client's Google Business Profile and old website.
  WebP, ≤200 KB, about 2x display width (static export skips the optimizer).
*/
import type { Photo } from "./services";

export const photos = {
  hero: { src: "/images/hero-electrician-tampa.webp", alt: "Scruggs Electric electrician installing a fixture in a Tampa home", width: 1600, height: 991 },
  about: { src: "/images/electrician-wiring-panel-tampa.webp", alt: "Scruggs Electric electrician wiring a panel", width: 1200, height: 1600 },
  crew: { src: "/images/scruggs-electric-crew.webp", alt: "The Scruggs Electric crew on a job site", width: 1080, height: 1472 },
  cta: { src: "/images/cta-service-upgrade-tampa.webp", alt: "Electrician working on an exterior service panel", width: 1600, height: 992 },
  heroCrew: { src: "/images/scruggs-electric-team-office-steps-tampa.webp", alt: "The Scruggs Electric team in company shirts on the front steps of their Seminole Heights office", width: 1599, height: 1330 },
  team: { src: "/images/scruggs-electric-team-seminole-heights-office.webp", alt: "The Scruggs Electric crew on the front steps of their Seminole Heights office", width: 1600, height: 729 },
  teamPorch: { src: "/images/scruggs-electric-team-porch.webp", alt: "Scruggs Electric electricians on the office porch", width: 1600, height: 900 },
  teamFamilies: { src: "/images/scruggs-electric-team-and-families.webp", alt: "The Scruggs Electric team and their families on the office steps", width: 1600, height: 1200 },
  crewGroup: { src: "/images/scruggs-electric-team-office-steps-tampa.webp", alt: "The Scruggs Electric team in company shirts on the front steps of their Seminole Heights office", width: 1599, height: 1330 },
  founder: { src: "/images/dennis-scruggs-founder.webp", alt: "Dennis Scruggs, founder of Scruggs Electric", width: 1096, height: 1600 },
} satisfies Record<string, Photo>;

export type GalleryItem = Photo & { caption?: string; span?: "tall" | "wide"; position?: string };

export const gallery: GalleryItem[] = [
  { src: "/images/electrician-installing-fixture-tampa.webp", alt: "Electrician installing a fixture", caption: "Fixture installation", width: 900, height: 1200, span: "tall" },
  { src: "/images/electrical-service-upgrade-tampa.webp", alt: "Electrician working on an exterior service panel", caption: "Service upgrade", width: 900, height: 1200, position: "50% 35%" },
  { src: "/images/chandelier-installation-tampa.webp", alt: "Installing a modern chandelier in a two-story foyer", caption: "Chandelier placement", width: 1200, height: 1600, span: "tall" },
  { src: "/images/scruggs-electric-crew.webp", alt: "Scruggs crew running new conductors outdoors", caption: "Outdoor wiring", width: 1080, height: 1472, position: "50% 30%" },
  { src: "/images/panel-change-before-after-tampa.webp", alt: "Before, during and after photos of a meter and panel replacement", caption: "Before & after panel change", width: 1600, height: 1600 },
  { src: "/images/led-mural-lighting-n-florida-ave.webp", alt: "LED lights illuminating a mural at The Wine Bar Cafe, 6426 N. Florida Ave", caption: "LED mural lighting, N. Florida Ave", width: 640, height: 480 },
  { src: "/images/interior-wiring-repair-tampa.webp", alt: "Electrician working in a hallway", caption: "Interior wiring", width: 1200, height: 1600, span: "wide", position: "50% 35%" },
  { src: "/images/whole-home-rewire-tampa.webp", alt: "New wiring run through open wall studs", caption: "Whole-home rewire", width: 1200, height: 896, span: "wide" },
  { src: "/images/knob-and-tube-wiring-attic-tampa.webp", alt: "Knob-and-tube wiring in the attic of a 1920s home", caption: "Knob-and-tube in a 1920s attic", width: 1600, height: 1200, span: "wide" },
  { src: "/images/new-electrical-panel-tampa.webp", alt: "Newly installed electrical panel", caption: "New panel", width: 1200, height: 896 },
  { src: "/images/electrician-wiring-panel-tampa.webp", alt: "Electrician wiring a panel", caption: "Panel change", width: 1200, height: 1600, position: "50% 30%" },
];

/** Team photos from the client's old website gallery (scruggselectric.com/gallery/). No captions, by request. */
export const teamGallery: GalleryItem[] = [
  { ...photos.team, span: "wide" },
  { ...photos.crewGroup, position: "60% 40%" },
  { ...photos.teamPorch, position: "55% 40%" },
  { ...photos.teamFamilies, span: "wide", position: "50% 60%" },
  { src: "/images/scruggs-electric-electricians-tampa.webp", alt: "Scruggs Electric electricians together at the office", width: 1440, height: 810, position: "45% 40%" },
  { src: "/images/scruggs-electric-electricians-office.webp", alt: "Three Scruggs Electric electricians inside the office", width: 1600, height: 900 },
];

/** First eight tiles make a clean 4×3 grid on Home. */
export const homeGallery = gallery.slice(0, 8);
