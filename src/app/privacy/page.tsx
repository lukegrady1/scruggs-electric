import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/content/site.config";
import { pageMetadata } from "@/lib/seo";
import { addressLines, email, phone, telHref } from "@/lib/site";

/*
  Carried over from scruggselectrictampa.com/privacy-policy (effective
  10/12/2025). The SMS sections are what the GHL/LeadWell A2P 10DLC
  registration points to: keep their substance if this page is edited.
*/
export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.legalName} collects, uses and protects your personal information and SMS consent records. Questions? Call ${site.phone}.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy/" updated="December 2026 (effective October 12, 2025)">
      <div className="rounded-2xl bg-cream p-6 text-ink">
        <h2 className="!mt-0">Important notice regarding text messaging data</h2>
        <p className="mt-2">
          {site.legalName.toUpperCase()} DOES NOT share customer opt-in information, including phone numbers and consent records, with any affiliates or
          third parties for marketing, promotional, or any other purposes unrelated to providing our direct services. All text messaging originator
          opt-in data is kept strictly confidential.
        </p>
      </div>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Personal information:</strong> name, email address, phone number, physical address, payment information when you make a purchase or
          request a quote, and opt-in records and timestamps for all communication channels (SMS, email, etc.).
        </li>
        <li>
          <strong>Non-personal information:</strong> IP address, browser type, device information, website usage patterns and analytics, cookies and
          similar technologies.
        </li>
        <li>
          <strong>Customer communication:</strong> records of inquiries and service requests, appointment details and preferences, service history and
          feedback.
        </li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>Providing and improving our services</li>
        <li>Processing transactions and payments</li>
        <li>Communicating with you about your inquiries, appointments and promotions</li>
        <li>Ensuring security and fraud prevention</li>
        <li>Maintaining records of your communication preferences and consent</li>
      </ul>

      <h2>3. SMS messaging &amp; compliance</h2>
      <p>
        By opting into our SMS messaging services, you agree to receive text messages related to our services, including appointment reminders,
        customer support and important updates.
      </p>
      <ul>
        <li>You will only receive messages if you have explicitly opted in. We keep timestamped records of all opt-in actions.</li>
        <li>We comply with the Telephone Consumer Protection Act (TCPA) and all applicable laws.</li>
        <li>
          <strong>Opt out:</strong> reply STOP at any time. You will receive a final confirmation message, and no further messages will be sent unless you
          opt in again. All opt-out requests are processed immediately.
        </li>
        <li>
          <strong>Help:</strong> reply HELP for assistance{email ? <> or email <a href={`mailto:${email}`}>{email}</a></> : null}. Support is available during
          regular business hours.
        </li>
        <li>Message frequency varies based on your interactions with us. Messages relate directly to the services you requested. We do not send promotional content without specific consent.</li>
        <li>Message and data rates may apply. Carriers are not liable for delayed or undelivered messages.</li>
      </ul>
      <h3>SMS data protection statement</h3>
      <p>
        No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. Information sharing to subcontractors in
        support services, such as customer service, is permitted. All other use case categories exclude text messaging originator opt-in data and
        consent; this information will not be shared with any third parties.
      </p>

      <h2>4. Information sharing &amp; disclosure</h2>
      <p>We do not sell, rent, or trade personal information. We may share information with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who help us operate (for example payment processing, appointment scheduling, and the form and SMS providers
          that deliver messages you&rsquo;ve consented to). All are contractually required to keep it confidential and secure.
        </li>
        <li>
          <strong>Legal compliance:</strong> if required by law, legal process, valid law enforcement requests or court orders, or to protect our rights.
        </li>
        <li>
          <strong>Business transfers:</strong> in a merger, acquisition or sale of assets, your data remains protected under the terms of this policy.
        </li>
      </ul>

      <h2>5. Data security</h2>
      <p>
        We maintain reasonable security measures, including encryption of sensitive data, secure access controls, regular security reviews and
        employee training. No method of transmission over the Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
      </p>

      <h2>6. Cookies &amp; tracking technologies</h2>
      <p>
        We use cookies and similar technologies to analyze site traffic, remember your preferences and measure how well our services work. You can
        control cookies through your browser settings. The embedded quote form and Google Maps may set their own cookies under their providers&rsquo;
        policies.
      </p>

      <h2>7. Your rights &amp; choices</h2>
      <ul>
        <li>Access, update, or delete your personal information</li>
        <li>Request information on how we process your data</li>
        <li>Withdraw consent at any time for future communications</li>
        <li>Lodge a complaint with a supervisory authority if you believe your rights have been violated</li>
      </ul>

      <h2>8. Third-party links</h2>
      <p>Our website may link to third-party sites. We are not responsible for their privacy practices; this policy applies only to information collected by {site.legalName}.</p>

      <h2>9. Changes to this policy</h2>
      <p>We may update this policy periodically. The latest version will always be available on this page with its effective date.</p>

      <h2>10. Contact us</h2>
      <p>
        {site.legalName}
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
