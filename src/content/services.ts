/*
  Electrical services. Each entry powers a card on Home, a block on
  /services/ and a full SEO landing page at /services/[slug]/.

  Copy for panels, aluminum, knob-and-tube and cloth wiring is adapted from the
  client's own services page (scruggselectric.com/services/), cleaned up and
  expanded. 4-point, rewiring, lighting and repair copy comes from
  scruggselectrictampa.com. FAQ items with `draft: true` stay hidden until
  confirmed with the client.
*/

export type Photo = { src: string; alt: string; width: number; height: number };
export type FaqItem = { q: string; a: string; draft?: boolean };
export type ServiceSection = { h: string; p: string[]; sub?: boolean }; // sub: nested under the section before it

export type Service = {
  slug: string;
  name: string; // card / nav name
  h1: string; // detail page H1
  metaTitle: string; // ≤ 60 chars with the " | Scruggs Electric" suffix
  metaDescription: string; // 140–155 chars, phone + CTA
  short: string; // card blurb
  body: string[]; // intro paragraphs
  sections?: ServiceSection[]; // deeper explainer blocks on the detail page
  includes: string[]; // "What we handle"
  signs: string[]; // "Signs you need it"
  priceNote?: string; // only where the client already publishes pricing
  image: Photo;
  faq: FaqItem[];
  related: string[]; // slugs
};

export const services: Service[] = [
  {
    slug: "panel-upgrades",
    name: "Outdated Panel Replacement",
    h1: "Outdated Electrical Panel Replacement in Tampa",
    metaTitle: "Outdated Electrical Panel Replacement Tampa",
    metaDescription:
      "Federal Pacific, Zinsco, Challenger and other uninsurable panels replaced in Tampa. Licensed since 1992. Call Scruggs Electric at (813) 690-5135.",
    short:
      "Federal Pacific, Zinsco, Challenger and other uninsurable panels replaced with modern, code-compliant equipment, plus service upgrades.",
    body: [
      "Several brands of electrical panel are considered uninsurable, each for its own reasons. They include Federal Pacific, Zinsco, Challenger, Sylvania, Square D XO and Crouse-Hinds. If your Tampa home still has one, your insurance company or home inspector will likely flag it, and for good reason.",
      "Scruggs Electric has been replacing outdated panels across Hillsborough and Pinellas since 1992. We swap out the old equipment for a modern, code-compliant panel, upgrade amperage when your home needs more capacity, and handle the permit and inspection so your insurer is satisfied.",
    ],
    sections: [
      {
        h: "Federal Pacific (FPE) panels",
        p: [
          "Federal Pacific Electric was one of the most common manufacturers of breaker panels in North America from the 1950s to the 1980s, and millions were installed in homes across the country. As the years passed, electricians and home inspectors often found that FPE panels failed to provide proper overload protection.",
          "Experts now say an FPE panel can appear to work fine for years, but after a single overcurrent or short circuit it can overheat and become a fire hazard.",
        ],
      },
      {
        h: "Zinsco panels",
        p: [
          "Most Zinsco panels are obsolete today, but at one time they were extremely popular. Zinsco panels often fail to operate properly and can leave homeowners at risk of both fire and electrical shock.",
          "Like FPE panels, they may work fine for years. But as a home’s energy demands grow, they can overheat and catch fire, causing serious harm and damage.",
        ],
      },
    ],
    includes: [
      "Federal Pacific (FPE) panel replacement",
      "Zinsco and Sylvania panel replacement",
      "Challenger, Square D XO and Crouse-Hinds panels",
      "Service upgrades for more amperage",
      "Damaged panel and meter can replacement",
      "Permits and inspection coordination",
    ],
    signs: [
      "Your panel is Federal Pacific, Zinsco, Challenger, Sylvania, Square D XO or Crouse-Hinds",
      "Your insurer or home inspector flagged the panel",
      "Breakers that trip often or won’t reset",
      "A warm, buzzing or rusted panel cover",
      "Adding a big appliance, addition or EV charger",
    ],
    priceNote:
      "Most panel replacements in the Tampa area run $1,500 to $3,500, depending on your amperage needs and existing wiring. We give you a free, itemized quote before any work starts.",
    image: { src: "/images/new-electrical-panel-tampa.webp", alt: "Newly installed residential electrical panel in a Tampa home", width: 1200, height: 896 },
    faq: [
      {
        q: "Which electrical panels are considered uninsurable?",
        a: "Federal Pacific, Zinsco, Challenger, Sylvania, Square D XO and Crouse-Hinds panels are commonly flagged by insurance companies. If you have one of these, we recommend replacing it with a modern, code-compliant panel.",
      },
      {
        q: "Do I need to replace my Zinsco or Federal Pacific electrical panel?",
        a: "Yes. Both can look like they’re working fine for years, but they’re known to fail to trip during an overload or short circuit, which can lead to overheating and fire. They’re no longer manufactured, and most insurers won’t cover a home that still has one.",
      },
      {
        q: "How much does a panel replacement cost in Tampa?",
        a: "Most panel replacements in the Tampa area range from $1,500 to $3,500, depending on your home’s amperage needs and existing wiring. We provide free, itemized quotes with no hidden fees.",
      },
      {
        q: "Will a new panel help me pass my 4-point inspection?",
        a: "Often, yes. Outdated panels are one of the most common reasons Florida homes fail the electrical portion of a 4-point inspection. We can replace the panel and correct any other flagged electrical items.",
      },
    ],
    related: ["four-point-inspection-repairs", "aluminum-wiring-repair"],
  },
  {
    slug: "four-point-inspection-repairs",
    name: "4-Point Inspection Repairs",
    h1: "4-Point Inspection Electrical Repairs in Tampa",
    metaTitle: "4-Point Inspection Electrical Repairs Tampa",
    metaDescription:
      "Failed a Florida 4-point inspection? Scruggs Electric fixes flagged panels and wiring so you can get insured. Tampa, since 1992. Call (813) 690-5135.",
    short:
      "Failed an insurance inspection? We fix the electrical items flagged on Florida 4-point reports so you can get covered or renew fast.",
    body: [
      "Insurance companies in Florida often require a 4-point inspection before they’ll issue or renew a policy on an older home. It looks at four systems: electrical, plumbing, HVAC and roofing. When the electrical section comes back with problems, Scruggs Electric is who Tampa homeowners and realtors call.",
      "The items we see flagged most often are the same ones we specialize in: outdated panels like Federal Pacific and Zinsco, aluminum wiring connections, knob-and-tube wiring and cloth wiring. We read your report, explain what was flagged in plain language, give you a clear quote, and fix it properly.",
    ],
    includes: [
      "Reviewing your inspection report with you",
      "Outdated panel replacement (FPE, Zinsco, Challenger and more)",
      "Aluminum wiring connection repairs",
      "Knob-and-tube and cloth wiring replacement",
      "Double-tapped breakers, splices and grounding",
      "Work completed for your insurance deadline",
    ],
    signs: [
      "Your insurer is asking for a 4-point inspection",
      "The electrical section of your report failed",
      "You’re buying or selling an older home",
      "Your policy renewal is coming up",
    ],
    image: { src: "/images/four-point-inspection-electrical-panel.webp", alt: "Electrician inspecting an open breaker panel with a clipboard and meter", width: 1200, height: 896 },
    faq: [
      {
        q: "What is a 4-point electrical inspection and why do I need one?",
        a: "A 4-point inspection evaluates your home’s electrical, plumbing, HVAC and roofing systems. Insurance companies in Florida often require this inspection before issuing or renewing a policy. We can identify and repair any electrical issues that could cause your inspection to fail.",
      },
      {
        q: "What electrical problems fail a 4-point inspection?",
        a: "The most common are uninsurable panels (Federal Pacific, Zinsco, Challenger, Sylvania, Square D XO, Crouse-Hinds), fuse boxes, aluminum branch wiring, knob-and-tube or cloth wiring, double-tapped breakers and visible hazards like open splices. We’ll go through your report item by item.",
      },
      {
        q: "Can you work around my insurance deadline?",
        a: "Tell us your deadline when you call. We schedule consultations within 24–48 hours for larger projects and will be upfront about timing before you commit.",
      },
    ],
    related: ["panel-upgrades", "aluminum-wiring-repair"],
  },
  {
    slug: "aluminum-wiring-repair",
    name: "Aluminum Wiring Repairs",
    h1: "Aluminum Wiring Repair in Tampa",
    metaTitle: "Aluminum Wiring Repair Tampa, FL",
    metaDescription:
      "Aluminum wiring repairs for Tampa homes built 1965–1973. We pigtail connections to copper so you can get insured. Call Scruggs Electric at (813) 690-5135.",
    short:
      "Homes built between 1965 and 1973 often have aluminum wiring. We repair the connections the safe, insurer-approved way, without tearing open your walls.",
    body: [
      "Electrical problems caused by aluminum wiring are a growing concern for homeowners whose houses were built between 1965 and 1973. The good news: it isn’t the aluminum wiring itself that’s the problem, it’s the connections at devices like outlets, switches and light fixtures.",
      "When homeowners hear that aluminum wiring is bad, many fear the worst and assume every wire inside the walls has to be replaced. That usually isn’t the case.",
    ],
    sections: [
      {
        h: "How we fix it",
        p: [
          "Recognized safety guidelines allow the connection problem to be fixed by pigtailing: joining a short length of copper wire to the aluminum with a connector rated for the job, such as an AlumiConn, so every outlet, switch and fixture connects to copper instead.",
          "It’s a targeted repair at each connection point, so it’s far less disruptive and less expensive than a full rewire.",
        ],
      },
      {
        h: "Why insurers care",
        p: [
          "Because of the increase in electrical fires caused by aluminum wiring faults in homes, many insurance companies now require homes with aluminum wiring to have the connections repaired before they’ll write or renew a policy. We’ll do the work and give you what you need for your insurer.",
        ],
      },
    ],
    includes: [
      "Pigtailing aluminum to copper at every connection",
      "AlumiConn-rated connectors",
      "Outlet, switch and fixture connection repairs",
      "Repairs flagged on 4-point inspections",
      "Full rewires when that’s the better option",
      "Documentation for your insurance company",
    ],
    signs: [
      "Your home was built between 1965 and 1973",
      "Your insurer or inspector noted aluminum wiring",
      "Warm or discolored outlets and switch plates",
      "Flickering lights or a faint burning smell",
      "Outlets or switches that stop working intermittently",
    ],
    image: { src: "/images/electrician-installing-fixture-tampa.webp", alt: "Scruggs Electric electrician working on a fixture connection", width: 900, height: 1200 },
    faq: [
      {
        q: "Do I have to replace all the aluminum wiring in my house?",
        a: "Usually not. The risk is at the connections to outlets, switches and fixtures, not the wire inside the walls. Pigtailing those connections to copper with approved connectors is an accepted repair, and it’s far less disruptive than a full rewire.",
      },
      {
        q: "Will my insurance cover a home with aluminum wiring?",
        a: "Many insurance companies now require the aluminum wiring connections to be repaired before they’ll issue or renew a policy. Once the repair is done, we can provide what you need for your insurer.",
      },
      {
        q: "How do I know if my home has aluminum wiring?",
        a: "Homes built between 1965 and 1973 are the most likely to have it. A 4-point inspection will usually note it, or we can check for you during a service call.",
      },
    ],
    related: ["four-point-inspection-repairs", "panel-upgrades"],
  },
  {
    slug: "knob-and-tube-wiring",
    name: "Knob & Tube Wiring",
    h1: "Knob-and-Tube Wiring Replacement in Tampa",
    metaTitle: "Knob-and-Tube Wiring Replacement Tampa, FL",
    metaDescription:
      "Knob-and-tube wiring replacement for historic Tampa homes. Seminole Heights electrician since 1992. Call Scruggs Electric at (813) 690-5135 for a quote.",
    short:
      "Common in homes wired before the 1940s, knob-and-tube has no ground wire and a much higher risk of shock and fire. We replace it with modern, grounded circuits.",
    body: [
      "Knob-and-tube wiring is an early standardized method of wiring buildings, in common use in North America from about 1880 to the early 1940s. One of the main differences from modern wiring is that there is no ground wire. That means it can’t safely handle anything with a three-prong plug, and the risk of shock and fire is much greater.",
      "Based in historic Seminole Heights for more than 30 years, Scruggs Electric knows Tampa’s older homes inside and out: plaster walls, tight attics, original fixtures and all. We replace knob-and-tube with modern, grounded circuits while respecting the character of your home.",
    ],
    sections: [
      {
        h: "What can go wrong with knob-and-tube wiring?",
        p: ["Any of the problems below can cause short circuits or overheating. To avoid them, you may need to replace your home’s wiring."],
      },
      {
        h: "Insulation over the wiring",
        sub: true,
        p: [
          "Knob-and-tube wiring is coated with a rubber and cloth insulation, and it needs plenty of open air to shed the heat that builds up when current flows through it. If household insulation has been installed over it, there’s nowhere for that heat to go, and a fire is just waiting to happen.",
        ],
      },
      {
        h: "Excess use",
        sub: true,
        p: [
          "Knob-and-tube was installed when the average home had very few electrical appliances. Today’s TVs, computers, washers and dryers can easily overload it, especially with extension cords and power strips in the mix. Never remove the ground pin from a plug to fit a two-prong outlet.",
        ],
      },
      {
        h: "Alterations",
        sub: true,
        p: [
          "Most problems come from improper alterations. Replacement parts for such an old system are hard to find, which leads to dangerous makeshift fixes, and because the wiring is easy to reach it’s often spliced unsafely into modern wiring by handymen rather than licensed electricians.",
        ],
      },
      {
        h: "Damage",
        sub: true,
        p: [
          "Wear and tear, handyman fixes and other damage all take a toll. Porcelain knobs and tubes can crack, and the wires tend to sag and fray over time, exposing live conductors.",
        ],
      },
    ],
    includes: [
      "Knob-and-tube wiring removal and replacement",
      "New grounded circuits throughout",
      "Two-prong outlet upgrades with proper grounding",
      "Correcting unsafe splices into modern wiring",
      "Careful work in plaster walls and historic homes",
      "Preserving original fixtures where possible",
    ],
    signs: [
      "Your home was wired before the 1940s",
      "Porcelain knobs or tubes in the attic or crawlspace",
      "Mostly two-prong, ungrounded outlets",
      "Insulation blown in over old wiring",
      "An insurer or inspector flagged old wiring",
    ],
    image: { src: "/images/knob-and-tube-wiring-attic-tampa.webp", alt: "Knob-and-tube wiring in the attic of a 1920s Tampa home", width: 1600, height: 1200 },
    faq: [
      {
        q: "Is knob-and-tube wiring dangerous?",
        a: "It’s considered a fire and shock hazard by modern standards. It has no ground wire, it overheats when covered by insulation or overloaded by modern appliances, and decades of wear and improper alterations leave many systems with cracked insulators and frayed wires.",
      },
      {
        q: "Can I keep knob-and-tube wiring if it still works?",
        a: "Working isn’t the same as safe. Most insurance companies won’t cover a home with active knob-and-tube wiring, and it can’t safely support three-prong devices. We recommend replacing it.",
      },
      {
        q: "Do you work on historic homes in Seminole Heights?",
        a: "Every week. We’ve been based in Seminole Heights for more than 30 years, and older homes are a big part of what we do.",
      },
    ],
    related: ["cloth-wiring", "rewiring"],
  },
  {
    slug: "cloth-wiring",
    name: "Cloth Wiring",
    h1: "Cloth Wiring Replacement in Tampa",
    metaTitle: "Cloth Wiring Replacement Tampa, FL",
    metaDescription:
      "Cloth wiring inspection and replacement for Tampa homes built before 1960. Licensed since 1992. Call Scruggs Electric at (813) 690-5135 for a free quote.",
    short:
      "Common in homes built before 1960. If you’re seeing electrical faults or planning a renovation, it’s worth replacing with modern wiring.",
    body: [
      "Cloth wiring is the predecessor to modern plastic-coated wiring and is common in homes built before 1960. It doesn’t automatically put you at risk, but if you’re experiencing electrical faults or starting a renovation, you should seriously consider replacing it.",
      "Scruggs Electric will tell you honestly which kind of cloth wiring you have, whether it needs to go, and what it will take to replace it.",
    ],
    sections: [
      {
        h: "The basics of cloth wiring",
        p: [
          "Cloth-covered wiring in homes usually dates from the first half of the 20th century. It was the standard insulation of its day and kept homes running for many years. But it’s out of date and poses real risks now.",
          "Over time the cloth can become brittle and abraded, or be chewed by rodents and insects, exposing the wire underneath. When that happens, electricity can arc from one wire to another, and that’s a major fire hazard. Unlike modern plastic-insulated cable, older cloth wiring also often has no ground wire.",
        ],
      },
      {
        h: "Is all cloth wiring dangerous?",
        p: [
          "Not necessarily. The cloth wiring electricians worry about most is where the cloth is the only barrier around the metal conductor; that should be replaced right away. Much of the cloth wiring found in houses is actually cable with an outer cloth sheath over individually insulated wires, which may not be dangerous.",
          "Many insurance companies still treat cloth wiring as a fire hazard because the wiring can overheat the cloth. We can inspect it and tell you which kind you have.",
        ],
      },
    ],
    includes: [
      "Inspecting and identifying the type of cloth wiring",
      "Replacing cloth wiring with modern, grounded cable",
      "Partial or whole-home replacement",
      "Wiring for renovations and additions",
      "Repairs flagged by insurers and inspectors",
      "Outlet and switch upgrades",
    ],
    signs: [
      "Your home was built before 1960",
      "Frayed, brittle or crumbling cloth on visible wires",
      "Electrical faults, flickering or tripping breakers",
      "A renovation is planned",
      "Your insurer flagged cloth wiring",
    ],
    image: { src: "/images/interior-wiring-repair-tampa.webp", alt: "Scruggs Electric electrician replacing interior wiring in a Tampa home", width: 1200, height: 1600 },
    faq: [
      {
        q: "Is cloth wiring a fire hazard?",
        a: "It can be. When the cloth is the only covering on the wire and it becomes brittle or damaged, the exposed conductors can arc and start a fire. Cloth-sheathed cable with insulated wires inside is generally less of a concern, but many insurers flag both.",
      },
      {
        q: "Does cloth wiring have to be replaced?",
        a: "Not always. If you’re experiencing electrical faults, starting a renovation or your insurer requires it, replacement is the right call. We’ll inspect it and give you an honest recommendation.",
      },
    ],
    related: ["knob-and-tube-wiring", "rewiring"],
  },
  {
    slug: "rewiring",
    name: "Full Rewiring",
    h1: "Whole-House Rewiring in Tampa",
    metaTitle: "Whole-House Rewiring Tampa, FL",
    metaDescription:
      "Whole-house rewiring in Tampa and Pinellas, from old knob-and-tube to modern circuits. Licensed, insured, 1-year labor warranty. Call (813) 690-5135.",
    short:
      "When old or mixed wiring runs throughout the house, a complete rewire is often the safest answer. Done efficiently, with as little disruption as possible.",
    body: [
      "Sometimes a repair is enough. Sometimes, especially with knob-and-tube, cloth or heavily altered wiring, the safest and most cost-effective answer is a full rewire. Scruggs Electric handles both, for homes and businesses across Tampa Bay.",
      "Rewires are one of our core specialties. We plan the work to keep your home livable, keep you informed as we go, and leave you with safe, code-compliant wiring that’s ready for the way you live now.",
    ],
    includes: [
      "Whole-house and partial rewires",
      "New circuits and dedicated lines",
      "Outlet, switch and GFCI/AFCI upgrades",
      "Renovation and addition wiring",
      "Commercial build-outs and storefronts",
      "Code corrections and permit work",
    ],
    signs: [
      "Old, brittle or mixed wiring throughout",
      "Frequent tripping on several circuits",
      "A major renovation is planned",
      "Too few outlets and lots of extension cords",
    ],
    image: { src: "/images/whole-home-rewire-tampa.webp", alt: "New wiring run through open wall studs during a whole-home rewire", width: 1200, height: 896 },
    faq: [
      {
        q: "How long does a whole-house rewiring take?",
        a: "A complete home rewire typically takes 3 to 10 days depending on the size of the home, accessibility of the wiring, and scope of the project. We work efficiently to minimize disruption and keep your home safe throughout the process.",
      },
      {
        q: "Do you provide warranties on your electrical work?",
        a: "Yes. All our workmanship is backed by a 1-year labor warranty in addition to manufacturer warranties on parts and materials.",
      },
      {
        q: "Do you do commercial electrical work?",
        a: "Yes. We handle residential, commercial and industrial projects in Hillsborough and Pinellas, including ground-up store build-outs.",
      },
    ],
    related: ["knob-and-tube-wiring", "cloth-wiring"],
  },
  {
    slug: "electrical-repair",
    name: "Troubleshooting & Repair",
    h1: "Electrical Repair & Troubleshooting in Tampa",
    metaTitle: "Electrical Repair & Troubleshooting Tampa",
    metaDescription:
      "Tripping breakers, flickering lights or dead outlets? Same-day electrical repair in Tampa, Mon–Fri. Call Scruggs Electric at (813) 690-5135 today.",
    short:
      "Tripping breakers, flickering lights, warm outlets or burning smells. We track down the cause and fix it right the first time.",
    body: [
      "Electrical problems rarely happen at a convenient time. Scruggs Electric offers same-day service calls for urgent repairs during business hours, Monday through Friday, 7am to 5pm, across Tampa and the surrounding area.",
      "We find the actual cause, explain it clearly and fix it properly, whether it’s a dead outlet, a breaker that won’t stay on, flickering lights or storm damage. Neighbors on Nextdoor frequently recommend us for transparent pricing and efficient storm damage recovery.",
    ],
    includes: [
      "Tripping breakers and dead circuits",
      "Flickering or dimming lights",
      "Warm, sparking or dead outlets and switches",
      "Storm damage repair",
      "Electrical safety inspections",
      "Doorbells, chimes and small repairs",
    ],
    signs: [
      "Burning smell near outlets or the panel",
      "Warm or discolored switch plates",
      "Lights that flicker or dim",
      "Breakers that trip repeatedly",
      "Outdated two-prong outlets",
    ],
    image: { src: "/images/electrical-troubleshooting-junction-box.webp", alt: "Electrical junction box being repaired inside an open wall", width: 1200, height: 896 },
    faq: [
      {
        q: "How quickly can you respond to an electrical service call?",
        a: "We offer same-day service calls for urgent repairs during business hours, Monday through Friday, 7am to 5pm. For larger projects, we typically schedule consultations within 24-48 hours.",
      },
      {
        q: "What are the signs my home needs electrical repairs?",
        a: "Common warning signs include flickering lights, frequently tripping breakers, burning smells near outlets, warm or discolored switch plates, and outdated two-prong outlets. If you notice any of these, call us for a safety inspection right away.",
      },
      {
        q: "What should I do if I smell burning or see sparks?",
        a: "Turn off the breaker for that area if it’s safe to do so, keep clear, and call us. If there’s smoke or fire, call 911 first.",
      },
    ],
    related: ["panel-upgrades", "lighting"],
  },
  {
    slug: "lighting",
    name: "Lighting & Fixtures",
    h1: "Lighting Installation in Tampa",
    metaTitle: "Lighting Installation Tampa, FL",
    metaDescription:
      "Interior and exterior lighting, recessed lights, chandeliers, ceiling fans and LED retrofits in Tampa. Free quotes. Call Scruggs Electric at (813) 690-5135.",
    short:
      "Interior and exterior lighting, recessed cans, chandelier placement, ceiling fans and LED retrofits that cut energy bills.",
    body: [
      "Good lighting changes how a home or business feels. Scruggs Electric handles complete interior and exterior lighting installations across Tampa Bay, from a single kitchen fixture to recessed lighting throughout a home, specialty chandelier placement in two-story foyers, and full LED retrofits.",
      "You can see our work around town. One example is the LED lighting we installed at The Wine Bar Cafe on N. Florida Ave to show off its murals of Tampa Bay.",
    ],
    includes: [
      "Recessed and can lighting",
      "Chandelier and pendant placement, including high ceilings",
      "Ceiling fan installation and replacement",
      "Exterior, landscape and security lighting",
      "LED retrofits for homes and businesses",
      "Fixture replacement and repair",
    ],
    signs: [
      "Dark rooms or dated fixtures",
      "High energy bills from old bulbs",
      "A new chandelier or fan to hang",
      "Outdoor areas that need light at night",
    ],
    image: { src: "/images/recessed-led-lighting-install.webp", alt: "Recessed LED light installed in a ceiling", width: 1200, height: 896 },
    faq: [
      {
        q: "Can you install LED lighting and chandeliers?",
        a: "Yes. We handle all interior and exterior lighting installations including specialized chandelier placement, recessed lighting, and full LED retrofits to improve energy efficiency and home value.",
      },
      {
        q: "Can you hang a chandelier in a two-story foyer?",
        a: "Yes. High-ceiling chandelier placement is something we do regularly.",
      },
    ],
    related: ["electrical-repair", "rewiring"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Smaller services listed as chips under the main grid. */
export const alsoAvailable = [
  "Service upgrades",
  "Outlets & switches",
  "Dedicated circuits",
  "Ceiling fans",
  "Storm damage repair",
  "Commercial build-outs",
  "Code corrections",
  "Safety inspections",
];
