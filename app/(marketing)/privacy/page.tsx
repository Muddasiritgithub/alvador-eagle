import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Alvador Eagle collects, uses and protects the information you share with us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const email = siteConfig.email;
  return (
    <LegalPage title="Privacy Policy" updated="7 December 2026">
      <p>
        This policy explains what information Alvador Eagle (&quot;we&quot;, &quot;us&quot;) collects when you
        visit this website or contact us, why we collect it, and the choices you have. We keep it short
        and in plain language.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Contact form details</strong> — your name, email address, company (optional), the
          service and budget you select, and your message.
        </li>
        <li>
          <strong>Technical data</strong> — your IP address when you submit the form, stored only to
          protect us from spam and abuse.
        </li>
        <li>
          <strong>Emails</strong> — anything you send to us directly by email.
        </li>
      </ul>
      <p>We do not use advertising or analytics cookies on this website, and we do not sell your data.</p>

      <h2>How we use your information</h2>
      <ul>
        <li>To reply to your enquiry and prepare a proposal or estimate.</li>
        <li>To send you a confirmation that we received your message.</li>
        <li>To keep a record of our conversation if you become a client.</li>
        <li>To detect and block spam or misuse of our forms.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We only share information with service providers that help us run this website — for example our
        hosting and email providers — and only as needed for them to provide that service. We may also
        disclose information if the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Enquiries are kept for up to 24 months so we can follow up on conversations, then deleted. If you
        become a client, we keep project records for as long as needed to provide our services and meet
        legal obligations.
      </p>

      <h2>Cookies</h2>
      <p>
        The public website does not set tracking cookies. Our private admin area uses a single essential
        cookie to keep staff signed in; it is not used for tracking.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us at any time to see the information we hold about you, correct it, or delete it.
        Email <a href={`mailto:${email}`}>{email}</a> and we will respond within 30 days.
      </p>

      <h2>Security</h2>
      <p>
        Data is sent over encrypted connections (HTTPS), stored on access-controlled servers, and only
        available to team members who need it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we will update the date at the top of this page. Significant changes
        will be highlighted on the website.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
