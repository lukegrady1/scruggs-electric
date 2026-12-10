"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

/*
  Both forms live in the Scruggs Electric GHL sub-account (location
  VK0LKLVZt943Jy02IyMM), built Dec 2026 to match this site: Plus Jakarta Sans,
  cream fields, red pill button, no heading (the card supplies it).
  - hero:    Website – Hero Quote Form (name/phone + email/service in two
             columns via the form's custom CSS, then message; all required)
  - contact: Website – Contact Form (adds property address; message required)
  "Service needed" saves to the contact custom field contact.service_needed.

  Fields, the thank-you message and the styling
  (Form > Styles / Custom CSS) are edited in GHL, not here.
  form_embed.js is meant to resize the iframe, but it never reports a height
  for these forms, so each iframe gets a fixed height measured from the
  rendered form (no inner scrolling). Validation shows as a short note on
  the label row plus a red border (form custom CSS), so errors never grow it.
  The hero's two-column CSS kicks in when the iframe is 400px+ wide, so its
  height switches on the same width via a container query.
  scrolling="no" hides the scrollbar GHL's page shows even when the whole
  form fits. Re-measure these if fields are added or removed in GHL, or the
  bottom of the form will be cut off.
*/
// Branded GHL domain (CNAME forms -> brand.ludicrous.cloud in Netlify DNS,
// set as the Branded Domain in GHL Business Profile), not leadconnectorhq.com.
const FORM_HOST = "https://forms.scruggselectric.com";
const EMBED_SCRIPT = `${FORM_HOST}/js/form_embed.js`;

export const GHL_FORMS = {
  // heightClass: iframe height (!important beats the inline height that the
  // branded form_embed.js writes); height: data-height for form_embed.js
  hero: { id: "AL2aOs3DPm30PHSNy3DJ", name: "Website – Hero Quote Form", height: 480, heightClass: "h-[680px]! @min-[400px]:h-[480px]!" },
  contact: { id: "1se9NyMR6A46dL0JZKSD", name: "Website – Contact Form", height: 820, heightClass: "h-[820px]!" },
} as const;

export type GhlFormKey = keyof typeof GHL_FORMS;

export function GhlForm({ form }: { form: GhlFormKey }) {
  const { id, name, height, heightClass } = GHL_FORMS[form];
  const iframeId = `inline-${id}`;
  const ref = useRef<HTMLIFrameElement>(null);

  // The branded-domain form_embed.js resizes the iframe to a height a few px
  // short of the form and flips it to scrolling="yes", which brings back an
  // inner scrollbar. Keep it at scrolling="no"; the fixed height (classes
  // above, !important) already fits the whole form.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const lock = () => {
      if (el.getAttribute("scrolling") !== "no") el.setAttribute("scrolling", "no");
      if (el.style.overflow !== "hidden") el.style.overflow = "hidden";
    };
    lock();
    const obs = new MutationObserver(lock);
    obs.observe(el, { attributes: true, attributeFilter: ["scrolling", "style"] });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="@container">
      <iframe
        src={`${FORM_HOST}/widget/form/${id}`}
        ref={ref}
        id={iframeId}
        title={name}
        scrolling="no"
        className={`block w-full ${heightClass}`}
        style={{ border: "none", background: "transparent", colorScheme: "normal" }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={name}
        data-height={String(height)}
        data-layout-iframe-id={iframeId}
        data-form-id={id}
      />
      <Script src={EMBED_SCRIPT} strategy="lazyOnload" />
    </div>
  );
}
