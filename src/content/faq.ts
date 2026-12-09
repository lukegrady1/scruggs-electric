/*
  General FAQs (Home + Contact). Answers come from the client's current site.
  Items with `draft: true` are hidden (page + schema) until confirmed.
*/
import type { FaqItem } from "./services";

export const published = (items: FaqItem[]) => items.filter((i) => !i.draft);

export const generalFaq: FaqItem[] = [
  {
    q: "Are you licensed and insured in the state of Florida?",
    a: "Yes. Scruggs Electric II, LLC is fully licensed, bonded, and insured in Florida (license #EC13007998). We carry comprehensive liability coverage for your complete peace of mind.",
  },
  {
    q: "Do you offer free estimates for electrical work?",
    a: "Absolutely. We provide free, transparent, and itemized estimates with no obligation. Just request a free quote or call us and we’ll schedule a consultation.",
  },
  {
    q: "How quickly can you respond to an electrical service call?",
    a: "We offer same-day service calls for urgent repairs during business hours, Monday through Friday, 7am to 5pm. For larger projects, we typically schedule consultations within 24–48 hours.",
  },
  {
    q: "What areas of Tampa do you serve?",
    a: "We are headquartered in Seminole Heights and serve all of Hillsborough and Pinellas Counties. If you’re in the greater Tampa Bay region, give us a call and we’ll let you know if we can reach you.",
  },
  {
    q: "Do you provide warranties on your electrical work?",
    a: "Yes. All our workmanship is backed by a 1-year labor warranty in addition to manufacturer warranties on parts and materials.",
  },
  {
    q: "Are you a family-run business?",
    a: "Yes. Scruggs Electric II, LLC is a family-run business that has proudly served the Tampa community since 1992.",
  },
  {
    q: "Do you offer emergency service?",
    a: "Call us at (813) 690-5135 to check availability. If you smell burning or see sparks, turn off the breaker if it’s safe to do so and keep clear. If there’s smoke or fire, call 911 first.",
  },
];
