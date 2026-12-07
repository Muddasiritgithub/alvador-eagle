import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-page";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Alvador Eagle website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const email = siteConfig.email;
  return (
    <LegalPage title="Terms of Use" updated="7 December 2026">
      <p>
        These terms apply to your use of the Alvador Eagle website. By using the site you agree to them.
        If you don&apos;t agree, please don&apos;t use the site.
      </p>

      <h2>Our services</h2>
      <p>
        The information on this website describes the services we offer. It is not a binding offer. Every
        project is covered by its own written proposal or agreement, which sets out the scope, price,
        timeline and ownership terms for that work. If that agreement conflicts with these terms, the
        agreement wins.
      </p>

      <h2>Portfolio</h2>
      <p>
        Our portfolio includes client work and concept projects created to demonstrate our skills. Product
        names, screens and figures shown in concept projects are illustrative.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The text, design, graphics, code and logo on this website belong to Alvador Eagle unless stated
        otherwise. You may share links to our pages, but you may not copy or reuse our content or
        branding without written permission. Third-party names mentioned on the site (for example
        technologies we use) belong to their respective owners.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Don&apos;t send spam, malicious code or misleading information through our forms.</li>
        <li>Don&apos;t try to access areas of the site or our systems that aren&apos;t meant for you.</li>
        <li>Don&apos;t use the site in any way that breaks the law.</li>
      </ul>

      <h2>No warranty</h2>
      <p>
        We work hard to keep this website accurate and available, but it is provided &quot;as is&quot;. We
        don&apos;t guarantee that it will always be error-free or uninterrupted.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent allowed by law, Alvador Eagle is not liable for any indirect or consequential loss
        arising from your use of this website. Nothing in these terms limits liability that cannot be
        limited by law.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Our site may link to other websites. We are not responsible for their content or privacy
        practices.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top of the page shows when they
        last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>.
      </p>
    </LegalPage>
  );
}
