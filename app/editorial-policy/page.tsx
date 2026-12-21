import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Editorial Policy — USA Attorneys",
  description:
    "Editorial Policy for USA Attorneys (usaattorneys.company): how attorney profiles are sourced, how guides and settlement articles are researched, corrections, and advertising disclosure.",
  alternates: { canonical: `${SITE_URL}/editorial-policy` },
  openGraph: {
    title: "Editorial Policy | USA Attorneys",
    description:
      "How USA Attorneys sources attorney profiles, researches legal guides, handles corrections, and discloses advertising.",
    url: `${SITE_URL}/editorial-policy`,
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

export default function EditorialPolicyPage() {
  const url = `${SITE_URL}/editorial-policy`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Editorial Policy", item: url },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Editorial Policy",
    url,
    description:
      "Editorial Policy for USA Attorneys: profile sourcing, research methodology, corrections, and advertising disclosure.",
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
            <span className="sep">›</span> Editorial Policy
          </div>
          <h1>
            Editorial <em>Policy</em>
          </h1>
          <p>Last updated: December 21, 2026</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2>Operator and Editorial Responsibility</h2>
          <p>
            USA Attorneys is operated by <strong>Muhammad Raza Haider</strong>,
            who holds editorial responsibility for this site: directory
            sourcing, guide and settlement-article standards, corrections,
            and advertising disclosure. Editorial questions and correction
            requests can be sent via the{" "}
            <Link href="/contact">contact page</Link> or{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>
            .
          </p>

          <h2>General Legal Information Only</h2>
          <p>
            Everything published on USA Attorneys is general legal
            information for educational purposes. It is{" "}
            <strong>not legal advice</strong>, it does not create an
            attorney-client relationship, and it is not a substitute for a
            licensed attorney in your state. Laws, court rules, filing
            deadlines, and fee norms vary by state and change over time.
          </p>

          <h2>How Attorney Profiles Are Sourced</h2>
          <p>
            Most profiles in this directory are <strong>unclaimed</strong>.
            Our team compiles them from publicly available records — state
            bar and court listings, public firm websites, and other public
            directories — and labels each one &quot;Unclaimed Profile&quot;
            on the page. An unclaimed profile has not been supplied,
            reviewed, or verified by the attorney or firm named on it, and
            details such as phone numbers, addresses, and practice areas can
            be out of date.
          </p>
          <p>
            We do not copy attorney photos or client reviews, and we do not
            publish ratings for firms that have no verified reviews on this
            site. A listing is not an endorsement or recommendation.
          </p>
          <p>
            Attorneys and firms can claim their profile for free. Only after
            a claim is approved does a listing become firm-supplied, and the
            firm can then correct and expand its own details. Always verify
            licensing and disciplinary history with your state bar
            association before hiring.
          </p>

          <h2>How Guides and Settlement Articles Are Researched</h2>
          <ul>
            <li>
              Fee, cost, and settlement figures are drawn from public
              sources such as court filings and verdict reports, government
              and court websites, state bar guidance, and published fee
              surveys. Articles that cite specific figures include a sources
              section naming where the numbers come from.
            </li>
            <li>
              Settlement and verdict amounts describe past cases. They are
              not a prediction or guarantee of what any individual case is
              worth, and averages can hide wide variation between cases.
            </li>
            <li>
              Headlines may highlight a striking figure from the article,
              but the figure must be supported by the article body and its
              sources. We do not publish invented statistics.
            </li>
            <li>
              Guides are reviewed for accuracy when published and updated
              when laws, deadlines, or fee norms materially change; updated
              articles show their revision date.
            </li>
          </ul>

          <h2>Corrections and Removal Requests</h2>
          <p>
            If you spot an error — in a guide, a settlement figure, or an
            attorney profile — tell us via the{" "}
            <Link href="/contact">contact page</Link> or{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>
            . Attorneys may also request correction or removal of their
            profile through the same route. We review correction requests,
            fix verified errors, and note material corrections on the page.
          </p>

          <h2>Advertising and Independence</h2>
          <p>
            This site may display advertising served by third parties,
            including Google AdSense, on content pages. Advertising does
            not influence directory listings, rankings, or editorial
            content: firms cannot pay for a better position, and we do not
            publish paid reviews. Sponsored or paid content, if ever
            published, will be clearly labelled.
          </p>

          <h2>Contact</h2>
          <p>
            Editorial questions or corrections:{" "}
            <Link href="/contact">contact us</Link> or email{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
