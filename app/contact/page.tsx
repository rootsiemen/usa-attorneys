import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME } from "@/lib/data";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Contact Us — USA Attorneys",
  description:
    "Contact USA Attorneys: questions about the directory, listings, or corrections. We read every message.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact Us | USA Attorneys",
    description: "Get in touch with the USA Attorneys directory team.",
    url: `${SITE_URL}/contact`,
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

export default function ContactPage() {
  const url = `${SITE_URL}/contact`;
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Contact", item: url },
    ],
  };
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Contact Us",
    url,
    description:
      "Contact USA Attorneys: questions about the directory, listings, or corrections. We read every message.",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={webPageLd} />
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">›</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1>
            Contact <em>Us</em>
          </h1>
          <p>
            Questions about the directory, a listing, or a correction? Send us
            a message — we read every one.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose">
            <p>
              USA Attorneys is operated by{" "}
              <strong>Muhammad Raza Haider</strong>. For directory questions,
              listing corrections or removal requests, and editorial
              concerns, use the form below or email{" "}
              <a href="mailto:contact@usaattorneys.company">
                contact@usaattorneys.company
              </a>
              .
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
