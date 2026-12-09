/*
  Scruggs Electric: single source of truth for every client-specific fact.

  Rules:
  - Never invent anything. Unknown values stay "TODO" (strings) or empty
    (arrays / ""), and the site hides whatever depends on them.
  - `grep -rn TODO src/content` should list exactly the open items.
  - Schema (JSON-LD) is built from this file and skips any TODO/empty field.

  Sources (Dec 2026): scruggselectric.com (old WordPress site),
  scruggselectrictampa.com (current GHL-built site) and the Google Business
  Profile reviews shown on the Fynd mockup.
*/

export type Hours = { day: string; open: string; close: string };
export type Review = { name: string; text: string; rating?: number; source?: string };

export const site = {
  name: "Scruggs Electric",
  legalName: "Scruggs Electric II, LLC",
  owner: "Dennis Scruggs",
  ownerTitle: "Founder",
  founded: 1992,
  // Their own sites say "35+ years" (Tampa site) and "over 30 years" (WordPress). 1992 → 2026 is 34,
  // so the copy says "since 1992" / "30+ years". TODO(client): confirm which number they want to lead with.
  yearsLabel: "30+",
  license: "EC13007998", // Florida electrical contractor license, from both current sites
  domain: "https://scruggselectric.com", // TODO(client): confirm primary domain (scruggselectric.com vs scruggselectrictampa.com)
  tagline: "Lighting up Tampa Bay since 1992.",
  email: "scruggselectrictampa@gmail.com",
  phone: "(813) 690-5135",
  address: { street: "5609 N. Central Ave", city: "Tampa", region: "FL", postal: "33604", country: "US" },
  neighborhood: "Seminole Heights",
  geo: { lat: 27.9986545 as number | null, lng: -82.4550037 as number | null }, // Google Business Profile pin
  counties: ["Hillsborough County", "Pinellas County"],
  hours: [
    { day: "Monday", open: "07:00", close: "17:00" },
    { day: "Tuesday", open: "07:00", close: "17:00" },
    { day: "Wednesday", open: "07:00", close: "17:00" },
    { day: "Thursday", open: "07:00", close: "17:00" },
    { day: "Friday", open: "07:00", close: "17:00" },
  ] as Hours[],
  hoursSummary: "Mon–Fri, 7am–5pm",
  social: {
    facebook: "https://www.facebook.com/ScruggselectricII",
    nextdoor: "https://nextdoor.com/page/scruggs-electric-tampa-fl",
    googleBusiness: "https://www.google.com/maps?cid=11634041383524656342",
    googleReview: "https://g.page/r/CdZkLp__anShEAE/review",
    yelp: "TODO", // linked on the old site, URL not published
    instagram: "https://www.instagram.com/Scruggselectric/",
    bbb: "https://www.bbb.org/us/fl/tampa/profile/electrician/scruggs-electric-ii-llc-0653-90019263",
  },
  // Google rating as shown on the Fynd mockup, Dec 2026. TODO(client): re-check the count before launch.
  rating: { value: 5.0, count: 63, source: "Google" },
  badges: [
    { src: "/images/nextdoor-2024.webp", alt: "Nextdoor Neighborhood Favorite 2024" },
    { src: "/images/nextdoor-2023.webp", alt: "Nextdoor Neighborhood Favorite 2023" },
  ],
  team: ["Dennis", "Shawn", "Terry", "Michael"], // names customers mention in reviews; roles not confirmed
  logo: "/images/scruggs-electric-logo.webp",
  // Real Google reviews (verbatim excerpts, "…" marks a cut).
  reviews: [
    {
      name: "Margaret Mela",
      rating: 5,
      source: "Google",
      text: "We started with Scruggs Electric when we moved in 24 years ago and have been with them ever since. … When we first moved in we had some issues that sometimes come with houses built in 1925. They were able to handle it all... no problem. Dennis worked his magic years ago on our old brass tube door chime. He was able to restore the ancient mechanism and bring our beautiful old door bell back to life.",
    },
    {
      name: "Angela Yue",
      rating: 5,
      source: "Google",
      text: "Scruggs Electric is, hands down and without a doubt, my go-to for all my electrical needs. As a local business owner who has opened two stores from the ground up, I know how important it is to work with dependable contractors—and Scruggs has consistently gone above and beyond. … Their pricing is extremely fair, and the quality of their work and service is always stellar.",
    },
    {
      name: "Britteny Crouch",
      rating: 5,
      source: "Google",
      text: "I reached out when we had an electrical issue, and Dennis was incredibly responsive. He came out within 15 minutes to assess the situation and immediately jumped in to help. … If you’re looking for an electrician you can trust, look no further than Scruggs Electric!",
    },
    {
      name: "Michelle Cookson",
      rating: 5,
      source: "Google",
      text: "Seminole Heights based, family owned, the best at understanding and working on historic homes … Super responsive, just excellent customer service. Straightforward and super trustworthy. They take the time to explain all options and look for best ways to get the job done right.",
    },
    {
      name: "Amanda Clark",
      rating: 5,
      source: "Google",
      text: "Scruggs electric was recommended to me by a realtor friend. We used them to fix outlets in our former house and when I had an issue in our new house, they were the first electricians I called. Easy to schedule, straight forward and communicative, easy billing and easy to work with. I have had nothing but good experiences.",
    },
  ] as Review[],
};
