import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Privacy Policy — USA Attorneys",
  description:
    "Privacy Policy for USA Attorneys (usaattorneys.company): what data we collect, how we use it, cookies, and third-party advertising.",
  alternates: { canonical: `${SITE_URL}/privacy-policy` },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Privacy Policy | USA Attorneys",
    description:
      "Privacy Policy for USA Attorneys (usaattorneys.company): what data we collect, how we use it, cookies, and third-party advertising.",
    url: `${SITE_URL}/privacy-policy`,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "USA Attorneys",
      },
    ],
  },
};

export default function PrivacyPolicyPage() {
  const url = `${SITE_URL}/privacy-policy`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Privacy Policy", item: url },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy",
    url,
    description:
      "Privacy Policy for USA Attorneys (usaattorneys.company): what data we collect, how we use it, cookies, and third-party advertising.",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={webPageLd} />
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">›</span> Privacy Policy
          </div>
          <h1>
            Privacy <em>Policy</em>
          </h1>
          <p>Last updated: December 21, 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2>1. Information We Collect</h2>
          <p>
            <strong>Information you provide:</strong> When you use our contact
            form or list-your-firm form, we receive your name, email address,
            firm details, and message content.
          </p>
          <p>
            <strong>Automatically collected:</strong> We may collect basic
            technical data such as your IP address, browser type, device
            information, and pages visited, for security and analytics
            purposes.
          </p>
          <h2>2. How We Use Information</h2>
          <ul>
            <li>To respond to your inquiries and listing requests.</li>
            <li>To operate, maintain, and improve the directory.</li>
            <li>To detect and prevent fraud, spam, and abuse.</li>
          </ul>
          <p>
            We do not sell your personal information to third parties.
          </p>
          <h2>3. Cookies</h2>
          <p>
            We use essential cookies for site functionality. Analytics
            cookies (Google Analytics) and advertising cookies (Google
            AdSense) are used only with your consent: both start in a
            denied state and are enabled only if you accept non-essential
            cookies in the consent banner. When
            you first visit, our cookie consent banner lets you accept all
            cookies or reject all non-essential cookies; your choice is
            saved on your device and can be changed at any time from the
            Cookie Settings link in the footer. You can also control
            cookies through your browser settings.
          </p>
          <h2>4. Third-Party Advertising</h2>
          <p>
            We may display ads served by third-party advertising companies,
            including Google AdSense, on content pages only — advertising
            code does not load on our legal, account, or form pages. These companies may use cookies (including the
            Google DoubleClick cookie) to serve ads based on your visits to
            this and other websites. Google&apos;s use of advertising cookies
            enables it and its partners to serve ads based on your visit to
            our site and/or other sites on the Internet. You may opt out of
            personalized advertising by visiting{" "}
            <a
              href="https://adssettings.google.com/"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>
            .
          </p>
          <h2>5. Data Retention — How Long We Keep Your Information</h2>
          <p>
            We keep personal information only for as long as it is needed for
            the purpose it was collected for. Contact and listing inquiries
            are retained while we handle your request and for a reasonable
            period afterwards in case of follow-up, then deleted. Account
            information is kept while your account is active; when you ask
            us to delete your account, we remove your personal data from our
            active systems, except where we must keep a limited record to
            comply with legal obligations or prevent fraud. Analytics data
            is kept in aggregate form. Our data retention periods are
            reviewed so that information is not stored longer than necessary.
          </p>
          <h2>6. Your Rights</h2>
          <p>
            Depending on where you live, you may have rights over your
            personal data, including the right to access the information we
            hold about you, the right to rectification of inaccurate data,
            the right to erasure (deletion) of your data, the right to
            object to or restrict certain processing, and the right to data
            portability. To exercise any of these rights, email us at{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>{" "}
            or use our <Link href="/contact">contact page</Link>. We will
            respond to verified requests within a reasonable time. You can
            also withdraw cookie consent at any time using the Cookie
            Settings link in the footer.
          </p>
          <h2>7. Data Security</h2>
          <p>
            We take reasonable measures to protect your information, but no
            internet transmission is completely secure.
          </p>
          <h2>8. Children&apos;s Privacy</h2>
          <p>
            This site is not directed at children under 13, and we do not
            knowingly collect their information.
          </p>
          <h2>9. Changes</h2>
          <p>
            We may update this policy; the &quot;Last updated&quot; date above
            will reflect changes.
          </p>
          <h2>10. Contact</h2>
          <p>
            Privacy questions? <Link href="/contact">Contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
