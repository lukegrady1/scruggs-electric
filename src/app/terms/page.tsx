import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site.config";
import { pageMetadata } from "@/lib/seo";
import { addressLines, email, phone, telHref } from "@/lib/site";

/*
  Carried over from scruggselectrictampa.com/terms-of-service (effective
  10/12/2025), including the SMS program terms used for A2P 10DLC.
*/
export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description: `Terms of Service for ${site.legalName}, including SMS messaging terms, intellectual property and use of this website. Questions? Call ${site.phone}.`,
  path: "/terms/",
});

export default function TermsPage() {
  const name = site.legalName.toUpperCase();
  return (
    <LegalPage title="Terms of Service" path="/terms/" updated="December 2026 (effective October 12, 2025)">
      <h2 className="!mt-0">SMS messaging terms &amp; compliance</h2>
      <h3>1. Program description</h3>
      <p>
        This messaging program sends appointment confirmation and reminder messages to customers who have booked an appointment with {name} through our
        website or scheduling forms and have explicitly opted in to receive SMS notifications. Opt-in is collected via web forms with a dedicated
        checkbox for SMS consent. Messages include scheduling confirmations, appointment reminders, rescheduling updates and customer support
        communications.
      </p>
      <h3>2. Cancellation instructions</h3>
      <p>
        You can cancel the SMS service at any time. Simply text &ldquo;STOP&rdquo; to the same number that sent you messages. Upon sending
        &ldquo;STOP,&rdquo; we will confirm your unsubscribe status via SMS. Following this confirmation, you will no longer receive SMS messages from
        us. To rejoin, sign up as you did initially, and we will resume sending SMS messages to you.
      </p>
      <h3>3. Support information</h3>
      <p>
        If you experience issues with the messaging program, reply with the keyword &ldquo;HELP&rdquo; for more assistance, or reach out directly to{" "}
        {email && <a href={`mailto:${email}`}>{email}</a>}
        {phone && (
          <>
            {" "}or <a href={telHref(phone)}>{phone}</a>
          </>
        )}{" "}
        during business hours.
      </p>
      <h3>4. Carrier liability</h3>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
      <h3>5. Message &amp; data rates</h3>
      <p>
        Message and data rates may apply for messages sent to you from us and to us from you. Message frequency varies based on your service usage and
        appointment schedule. For questions about your text or data plan, contact your wireless provider.
      </p>
      <h3>6. Supported carriers</h3>
      <p>Our SMS program works with all major U.S. wireless carriers, including AT&amp;T, T-Mobile, Verizon and most regional carriers.</p>
      <h3>7. Age restriction</h3>
      <p>You must be 18 years or older to participate in our SMS program.</p>
      <h3>8. Privacy policy</h3>
      <p>
        For privacy-related inquiries, please see our <Link href="/privacy/">Privacy Policy</Link>. We comply with all applicable laws and
        regulations, including the Telephone Consumer Protection Act (TCPA) and CTIA guidelines, regarding SMS communications.
      </p>

      <h2>General terms</h2>
      <p>
        Accessing this site, in any manner, whether automated or otherwise, constitutes use of the site and your agreement to be bound by these Terms of
        Service. We may change these terms or impose new conditions from time to time by posting the revised terms here. By continuing to use the site
        after we post changes, you accept the modified terms.
      </p>

      <h2>Intellectual property rights</h2>
      <h3>Our limited license to you</h3>
      <p>
        This site and all materials available on it are the property of {name} and/or our affiliates or licensors and are protected by copyright,
        trademark and other intellectual property laws. The site is provided solely for your personal, non-commercial use. Unless explicitly
        authorized, you may not modify, copy, reproduce, republish, upload, post, transmit, translate, sell, create derivative works from, exploit or
        distribute any material from the site. You may download or print one copy of individual pages for personal, non-commercial use, provided you
        keep all copyright and proprietary notices intact.
      </p>
      <h3>Your license to us</h3>
      <p>
        By posting or submitting any material (including comments, photos and videos) to us via the site, social media or other digital venues, you
        represent that you own the material or have the necessary permissions, and you grant us a royalty-free, perpetual, irrevocable, non-exclusive,
        worldwide license to use, modify, transmit, distribute and publicly display it.
      </p>

      <h2>Third-party links</h2>
      <p>
        We may link to sites maintained by third parties. Linking does not imply endorsement or sponsorship of those sites or the information,
        products or services offered on them. Any dealings with third-party vendors are solely between you and that third party.
      </p>

      <h2>Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless {name}, its affiliates, and their officers, directors, agents and employees from any claims, damages,
        liabilities, costs and expenses arising from your breach of these Terms of Service.
      </p>

      <h2>Termination</h2>
      <p>We may terminate or suspend your access to the site, without notice, if we determine you have violated these terms or engaged in unlawful conduct.</p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Florida. Any dispute arising under these terms shall be resolved through binding
        arbitration in that jurisdiction.
      </p>

      <h2>Contact</h2>
      <p>
        {name}
        <br />
        {addressLines.join(", ")}
        <br />
        {phone && <a href={telHref(phone)}>{phone}</a>}
        {email && (
          <>
            {" · "}
            <a href={`mailto:${email}`}>{email}</a>
          </>
        )}
      </p>
    </LegalPage>
  );
}
