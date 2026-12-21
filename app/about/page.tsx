import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { DevCta } from "@/components/DevCta";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Us — USA Attorneys",
  description:
    "About USA Attorneys: a free directory helping Americans find qualified attorneys in all 50 states and major practice areas.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About Us | USA Attorneys",
    description:
      "About USA Attorneys: a free directory helping Americans find qualified attorneys in all 50 states and major practice areas.",
    url: `${SITE_URL}/about`,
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

export default function AboutPage() {
  const url = `${SITE_URL}/about`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "About", item: url },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "About Us",
    url,
    description:
      "About USA Attorneys: a free directory helping Americans find qualified attorneys in all 50 states and major practice areas.",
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
            <span className="sep">›</span> About
          </div>
          <h1>
            About <em>USA Attorneys</em>
          </h1>
          <p>
            A free, independent directory connecting Americans with qualified
            attorneys in every state.
          </p>
          <p>
            <strong>One wrong lawyer can cost you thousands.</strong> We help
            you compare before you call, hire, or sign.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2>What We Do</h2>
          <p>
            USA Attorneys (usaattorneys.company) is a legal directory covering
            all 50 US states and the practice areas people search for most —
            personal injury, divorce, criminal defense, immigration,
            bankruptcy, estate planning, DUI, workers&apos; compensation, real
            estate, and business law.
          </p>
          <p>
            Every guide on this site is written in plain English: what each
            type of lawyer does, when you actually need one, how fees work,
            and the questions to ask before you hire. No legal jargon, no
            paywalls.
          </p>
          <h2>How Listings Work</h2>
          <p>
            Most attorney profiles in this directory are{" "}
            <strong>unclaimed</strong>. They are compiled by our team from
            publicly available records — such as state bar and court
            listings and firms&apos; own public websites — so visitors can
            find attorneys by state and practice area. An unclaimed profile
            has <strong>not</strong> been supplied, reviewed, or verified by
            the attorney or firm named on it, and it is labelled
            &quot;Unclaimed Profile&quot; on the page.
          </p>
          <p>
            Attorneys and firms can claim their profile for free. Only after
            a claim is approved does a listing become firm-supplied: the
            firm can then correct its details and add information about its
            practice. Until that happens, treat profile details as a
            starting point and verify licensing and contact information with
            your state bar association before hiring.
          </p>
          <h2>Who Operates This Site</h2>
          <p>
            USA Attorneys is operated by <strong>Muhammad Raza Haider</strong>,
            who is responsible for the directory, its editorial content, and
            correction requests. You can reach the operator through the{" "}
            <Link href="/contact">contact page</Link> or at{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>
            .
          </p>
          <h2>Editorial Standards</h2>
          <p>
            Our guides and settlement articles follow a published{" "}
            <Link href="/editorial-policy">Editorial Policy</Link> covering
            sources, methodology, corrections, and advertising disclosure.
            Everything on this site is general legal information only — not
            legal advice, and reading it does not create an attorney-client
            relationship.
          </p>
          <h2>Our Promise</h2>
          <ul className="check-list">
            <li>Free for visitors, free for attorneys to list.</li>
            <li>No fake reviews and no paid rankings. Unclaimed profiles are clearly labelled and built from public records.</li>
            <li>General legal information only — never a substitute for a lawyer.</li>
          </ul>
          <h2>Contact</h2>
          <p>
            Questions, corrections, or partnership inquiries?{" "}
            <Link href="/contact">Get in touch</Link> or email{" "}
            <a href="mailto:contact@usaattorneys.company">
              contact@usaattorneys.company
            </a>{" "}
            — we read every message. Attorneys who want a profile corrected
            or removed can use the same route.
          </p>
          <DevCta />
        </div>
      </section>
    </>
  );
}
