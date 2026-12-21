import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Terms of Service — USA Attorneys",
  description:
    "Terms of Service for USA Attorneys (usaattorneys.company): acceptable use, listing rules, and legal disclaimers.",
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: "Terms of Service | USA Attorneys",
    description:
      "Terms of Service for USA Attorneys (usaattorneys.company): acceptable use, listing rules, and legal disclaimers.",
    url: `${SITE_URL}/terms`,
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

export default function TermsPage() {
  const url = `${SITE_URL}/terms`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Terms of Service", item: url },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service",
    url,
    description:
      "Terms of Service for USA Attorneys (usaattorneys.company): acceptable use, listing rules, and legal disclaimers.",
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
            <span className="sep">›</span> Terms of Service
          </div>
          <h1>
            Terms of <em>Service</em>
          </h1>
          <p>Last updated: December 21, 2026</p>
          <p>
            <strong>Read this before you rely on any listing.</strong> One
            detail below decides what this directory can and cannot do.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2>1. Not Legal Advice</h2>
          <p>
            All content on USA Attorneys is general legal information for
            educational purposes only. It is <strong>not legal advice</strong>,
            and reading this site does not create an attorney-client
            relationship. Laws vary by state and change over time — consult a
            licensed attorney in your state about your specific situation.
          </p>
          <h2>2. Directory Listings</h2>
          <ul>
            <li>
              Most listings are <strong>unclaimed profiles</strong> compiled
              by us from publicly available records (for example state bar
              and court listings and firms&apos; public websites). An
              unclaimed profile has not been supplied, reviewed, or verified
              by the attorney or firm named on it.
            </li>
            <li>
              A listing becomes firm-supplied only after the attorney or
              firm claims it and the claim is approved. Claimed listings are
              labelled as claimed; unclaimed listings are labelled
              &quot;Unclaimed Profile&quot;.
            </li>
            <li>
              We do not independently verify credentials, licensing status,
              or contact details on unclaimed profiles. Always check your
              state bar association before hiring an attorney.
            </li>
            <li>
              Attorneys may request a correction or removal of their
              profile at any time via our{" "}
              <Link href="/contact">contact page</Link> or{" "}
              <a href="mailto:contact@usaattorneys.company">
                contact@usaattorneys.company
              </a>
              . See our{" "}
              <Link href="/editorial-policy">Editorial Policy</Link> for how
              profiles are sourced and corrected.
            </li>
            <li>
              We may refuse, edit, or remove any listing at our discretion,
              including misleading or incomplete submissions.
            </li>
            <li>
              A listing on this site is not an endorsement or recommendation.
            </li>
          </ul>
          <h2>3. Acceptable Use</h2>
          <p>
            You agree not to misuse the site: no scraping at abusive volumes,
            no spam, no unlawful content, and no attempts to disrupt the
            service.
          </p>
          <h2>4. Intellectual Property</h2>
          <p>
            Site design, text, and graphics are owned by USA Attorneys. You
            may link to our pages but may not republish our content without
            permission.
          </p>
          <h2>5. Limitation of Liability</h2>
          <p>
            The site is provided &quot;as is.&quot; To the maximum extent
            permitted by law, we are not liable for any decisions you make
            based on directory information or site content.
          </p>
          <h2>6. Changes</h2>
          <p>
            We may update these terms; continued use of the site means you
            accept the current version.
          </p>
          <h2>7. Contact</h2>
          <p>
            Questions about these terms? <Link href="/contact">Contact us</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
