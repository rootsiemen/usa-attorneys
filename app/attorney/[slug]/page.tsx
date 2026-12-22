import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SITE_URL,
  SITE_NAME,
  DISCLAIMER,
  getState,
  getPractice
} from "@/lib/data";
import {
  getAttorney,
  getAllAttorneySlugs,
  getAttorneysByState,
} from "@/lib/attorneys-db";
import type { Attorney } from "@/lib/data";
import { isIndexableProfile } from "@/lib/profile-indexing";
import { DevCta } from "@/components/DevCta";
import { JsonLd } from "@/components/JsonLd";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { AttorneyRating } from "@/components/AttorneyRating";
import { AppointmentForm } from "@/components/AppointmentForm";
import { getRatingSummary, getUserRating } from "@/lib/ratings";
import { getServerSession } from "next-auth";
import { TOOLS } from "@/lib/tools";
import { getAllPostSummariesMerged } from "@/lib/posts";
import { authOptions } from "@/lib/auth";

export async function generateStaticParams() {
  const slugs = await getAllAttorneySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const attorney = await getAttorney((await params).slug);
  if (!attorney) return {};
  const url = `${SITE_URL}/attorney/${attorney.slug}`;
  const state = getState(attorney.state);
  // Keep the rendered title <= 60 chars (the layout template appends
  // " | USA Attorneys"), description 120-160 chars — Ahrefs flags
  // otherwise. Length-aware: prefer name + firm + city, drop the firm
  // when that overflows, and drop the brand suffix as a last resort
  // (an { absolute } title bypasses the layout template).
  const suffix = ` | ${SITE_NAME}`;
  const withFirm = attorney.firm
    ? `${attorney.name} — ${attorney.firm} (${attorney.city})`
    : null;
  const noFirm = `${attorney.name} (${attorney.city})`;
  const title: Metadata["title"] =
    withFirm && (withFirm + suffix).length <= 60
      ? withFirm
      : (noFirm + suffix).length <= 60
        ? noFirm
        : { absolute: noFirm.length <= 60 ? noFirm : attorney.name };
  const shortFirm = attorney.firm.length > 28 ? attorney.firm.slice(0, 26).trimEnd() + "…" : attorney.firm;
  const description = `${attorney.name}, ${shortFirm} in ${attorney.city}, ${state?.name ?? ""}. Phone, practice areas & profile. Free attorney directory — claim this listing.`.slice(0, 158);
  return {
    title,
    description,
    // Sparse unclaimed no-bio profiles: noindex,follow (see
    // lib/profile-indexing.ts). Claimed/bio/traffic profiles index.
    robots: isIndexableProfile(attorney)
      ? undefined
      : { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: {
      title: `${attorney.name} | ${SITE_NAME}`,
      description,
      url,
      type: "profile",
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
}

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return `tel:+1${digits}`;
}

export default async function AttorneyPage({ params }: { params: Promise<{ slug: string }> }) {
  const attorney = await getAttorney((await params).slug);
  if (!attorney) notFound();

  const ratingSummary = await getRatingSummary(attorney.slug).catch(() => ({
    average: 0,
    count: 0,
  }));
  const session = await getServerSession(authOptions).catch(() => null);
  const myRating = session?.user?.email
    ? await getUserRating(attorney.slug, session.user.email).catch(() => 0)
    : 0;

  const state = getState(attorney.state);
  const url = `${SITE_URL}/attorney/${attorney.slug}`;
  const areas = attorney.practiceAreas
    .map((s) => getPractice(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const primaryArea = areas[0];
  const relatedTools = TOOLS.filter((tool) =>
    attorney.practiceAreas.includes(tool.practiceSlug)
  ).slice(0, 3);
  const allPosts = await getAllPostSummariesMerged().catch(() => []);
  const relatedGuides = allPosts
    .filter(
      (p) =>
        attorney.practiceAreas.includes(p.practiceArea) ||
        (state && p.state === state.slug)
    )
    .slice(0, 3);

  // Same-state attorneys for the "more attorneys" links: same city
  // first, then a sample from other cities in the state. Both windows
  // rotate with this profile's position in the state ordering instead
  // of always taking the first 6: the old first-6 slices linked the
  // same handful of profiles from every page and left the rest with
  // their state page as their only incoming internal link. Each
  // profile now links the 6 profiles that follow it (wrap-around), so
  // every profile is in turn linked from its neighbours' pages.
  const stateAttorneys = state
    ? await getAttorneysByState(attorney.state)
    : [];
  const rotateWindow = <T,>(list: T[], start: number, n: number): T[] => {
    if (list.length <= n) return list;
    const s = ((start % list.length) + list.length) % list.length;
    return Array.from(
      { length: n },
      (_, i) => list[(s + i) % list.length]
    );
  };
  const stateIdx = Math.max(
    0,
    stateAttorneys.findIndex((a) => a.slug === attorney.slug)
  );
  const cityPeers = stateAttorneys.filter((a) => a.city === attorney.city);
  const cityIdx = Math.max(
    0,
    cityPeers.findIndex((a) => a.slug === attorney.slug)
  );
  const sameCity = rotateWindow(
    cityPeers.filter((a) => a.slug !== attorney.slug),
    cityIdx,
    6
  );
  const otherCities = rotateWindow(
    stateAttorneys.filter((a) => a.city !== attorney.city),
    stateIdx,
    6
  );

  // Profile FAQ — answers use only this profile's own public-record
  // data plus the practice area's generic fee guidance. Nothing here
  // invents facts about the individual attorney.
  const faqItems = [
    {
      q: `How much does it cost to hire ${attorney.name}?`,
      a: primaryArea
        ? `${primaryArea.fees} Those are typical arrangements for ${primaryArea.shortTitle.toLowerCase()} cases${
            state ? ` in ${state.name}` : ""
          } — ${attorney.name}'s own rates are not published on this page, so ask for the fee agreement in writing at your first consultation.`
        : `Fees depend on the type and complexity of your case, and ${attorney.name}'s rates are not published on this page. Ask for the fee agreement in writing at your first consultation so you know exactly what you will be charged.`,
    },
    {
      q: `How do I contact ${attorney.name}?`,
      a: attorney.phone
        ? `Call ${attorney.firm} at ${attorney.phone}.${
            attorney.address
              ? ` The office address on file is ${attorney.address}.`
              : ""
          }${
            attorney.website
              ? " You can also reach the firm through its website, linked above."
              : ""
          }`
        : `No public phone number is listed for ${attorney.name} yet.${
            attorney.website
              ? " You can reach the firm through its website, linked above."
              : " If you are the attorney, claim this profile free to add contact details."
          }`,
    },
    {
      q: `Is ${attorney.name}'s profile verified?`,
      a: attorney.claimed
        ? `Yes — ${attorney.name} has claimed this profile, so the firm can update its details and respond to reviews.`
        : `This is an unclaimed profile. The details come from public records and have not been verified by ${attorney.name} yet, so confirm anything important directly with the firm before relying on it.`,
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Attorneys by State",
        item: `${SITE_URL}/attorneys`,
      },
      ...(state
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: `${state.name} Attorneys`,
              item: `${SITE_URL}/attorneys/${state.slug}`,
            },
          ]
        : []),
      {
        "@type": "ListItem",
        position: state ? 4 : 3,
        name: attorney.name,
        item: url,
      },
    ],
  };

  const attorneyLd = {
    "@context": "https://schema.org",
    "@type": "Attorney",
    name: attorney.name,
    url,
    // Omit telephone entirely when the profile has no phone on file —
    // an empty string is a structured-data validation error.
    ...(attorney.phone ? { telephone: attorney.phone } : {}),
    ...(attorney.address
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: attorney.address,
            addressLocality: attorney.city,
            addressRegion: state?.name ?? attorney.state,
            addressCountry: "US",
          },
        }
      : {}),
    ...(attorney.website ? { sameAs: [attorney.website] } : {}),
  };

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={attorneyLd} />
      <JsonLd data={faqLd} />
      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              ›
            </span>
            <Link href="/attorneys">Attorneys by State</Link>
            <span className="sep" aria-hidden="true">
              ›
            </span>
            {state && (
              <>
                <Link href={`/attorneys/${state.slug}`}>
                  {state.name} Attorneys
                </Link>
                <span className="sep" aria-hidden="true">
                  ›
                </span>
              </>
            )}
            <span aria-current="page">{attorney.name}</span>
          </nav>
          <div
            style={{
              display: "flex",
              gap: 20,
              alignItems: "center",
              marginTop: 16,
            }}
          >
            <div
              aria-hidden="true"
              className="attorney-avatar"
              style={{ width: 88, height: 88, fontSize: 32 }}
            >
              {initials(attorney.name)}
            </div>
            <div>
              <h1 style={{ margin: 0 }}>{attorney.name}</h1>
              <p style={{ margin: "4px 0 0" }}>
                {attorney.firm} · {attorney.city}
                {state ? `, ${state.name}` : ""}
              </p>
              {attorney.claimed ? (
                <span className="badge-claimed">✓ Claimed Profile</span>
              ) : (
                <span className="badge-unclaimed">Unclaimed Profile</span>
              )}
              <p style={{ margin: "10px 0 0", fontWeight: 600 }}>
                Before you call {attorney.name}, ask the fee question most
                clients forget: what will you actually keep or owe, in writing?
              </p>
              <AttorneyRating
                slug={attorney.slug}
                adminStars={attorney.adminStars ?? 0}
                initialAverage={ratingSummary.average}
                initialCount={ratingSummary.count}
                initialMine={myRating}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          {!attorney.claimed && (
            <p className="notice">
              This is an unclaimed profile. The information below comes from
              public records and has not been verified by the attorney. Are
              you {attorney.name}?{" "}
              <Link href={`/claim/${attorney.slug}`}>Claim this profile free</Link> to
              update it.
            </p>
          )}

          <h2>Profile Facts</h2>
          <table>
            <tbody>
              <tr><th>Attorney</th><td>{attorney.name}</td></tr>
              {attorney.firm && (<tr><th>Firm</th><td>{attorney.firm}</td></tr>)}
              <tr><th>Location</th><td>{attorney.city}{state ? `, ${state.name}` : ""}</td></tr>
              {areas.length > 0 && (
                <tr><th>Practice areas</th><td>{areas.map((p) => p.title).join(", ")}</td></tr>
              )}
              <tr><th>Phone</th><td>{attorney.phone || "Not listed"}</td></tr>
              <tr><th>Address</th><td>{attorney.address || "Not listed"}</td></tr>
              <tr><th>Website</th><td>{attorney.website ? (
                <a href={attorney.website} target="_blank" rel="noopener noreferrer">
                  {attorney.website.replace(/^https?:\/\//, "")}
                </a>
              ) : "Not listed"}</td></tr>
              {typeof attorney.yearsLicensed === "number" && (
                <tr><th>Years licensed</th><td>{attorney.yearsLicensed}</td></tr>
              )}
              <tr><th>Profile status</th><td>{attorney.claimed ? "Claimed by the attorney/firm" : "Unclaimed — compiled from public records"}</td></tr>
            </tbody>
          </table>

          <div className="notice">
            <h2 style={{ marginTop: 0 }}>How this profile was compiled</h2>
            <p>
              {attorney.claimed
                ? "This profile has been claimed, so the attorney or firm can update its details. Licensing and credentials should still be confirmed with the relevant state bar before you hire."
                : "This is an unclaimed profile compiled from public records such as state bar and court listings and firms' public websites. The attorney has not supplied, reviewed, or verified these details, and USA Attorneys does not verify licensing or credentials. Confirm the attorney's licence and disciplinary record with the relevant state bar before you hire."}
            </p>
            <p>
              See our <Link href="/editorial-policy">editorial policy</Link> for
              sourcing and corrections. Spot an error?{" "}
              <Link href="/contact">Request a correction or removal</Link>.
              {attorney.claimed ? null : (
                <> Are you {attorney.name}?{" "}
                <Link href={`/claim/${attorney.slug}`}>Claim this profile free</Link>{" "}
                to update it.</>
              )}
            </p>
          </div>

          <h2>Contact</h2>
          {attorney.phone ? (
            <p>
              <a href={telHref(attorney.phone)} className="btn btn-burgundy">
                Call {attorney.phone}
              </a>
            </p>
          ) : (
            <p className="notice">
              No public phone number on file for this attorney.{" "}
              <Link href={`/claim/${attorney.slug}`}>
                Claim this profile
              </Link>{" "}
              to add contact details.
            </p>
          )}
          {attorney.address && (
            <p>
              <strong>Address:</strong> {attorney.address}
            </p>
          )}
          {attorney.website && (
            <p>
              <strong>Website:</strong>{" "}
              <a
                href={attorney.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {attorney.website.replace(/^https?:\/\//, "")}
              </a>
            </p>
          )}
          {typeof attorney.yearsLicensed === "number" && (
            <p>
              <strong>Years licensed:</strong> {attorney.yearsLicensed}
            </p>
          )}

          <h2>{attorney.claimed ? "Book an Appointment" : "Request a Callback"}</h2>
          <p>
            {attorney.claimed ? (
              <>Request an appointment with {attorney.name}
              {attorney.firm ? ` at ${attorney.firm}` : ""}. The firm will
              confirm the time by email.</>
            ) : (
              <>This profile is unclaimed, so {attorney.firm || "the firm"} has
              not joined USA Attorneys and cannot confirm appointments here.
              Send a callback request and USA Attorneys will pass it on where
              a public contact route is available — or contact the firm
              directly using the details above for a faster response.</>
            )}
          </p>
          <AppointmentForm slug={attorney.slug} attorneyName={attorney.name} />

          {attorney.bio && (
            <>
              <h2>About</h2>
              <p>{attorney.bio}</p>
            </>
          )}

          {areas.length > 0 && (
            <>
              <h2>Practice Areas</h2>
              <div className="grid-3">
                {areas.map((p) => (
                  <Link key={p.slug} href={`/${p.slug}`} className="card">
                    <h3>{p.title}</h3>
                    <p>{p.directAnswer}</p>
                    <span className="card-link">Learn more →</span>
                  </Link>
                ))}
              </div>
            </>
          )}

          {primaryArea && (
            <>
              <h2>Fees &amp; What to Expect</h2>
              <p>{primaryArea.fees}</p>
              <p>
                When you first speak with {attorney.firm || "the firm"}, ask
                three things: how the fee is calculated, which case costs
                (filing fees, expert witnesses, records) you may owe on top
                of it, and whether the first consultation is free — many{" "}
                {primaryArea.shortTitle.toLowerCase()} attorneys offer one.
                Get every answer in writing before you sign. Fees and
                timelines always depend on the facts of your case and on{" "}
                {state ? `${state.name}'s` : "your state's"} rules, so treat
                any number quoted before a full case review as an estimate,
                not a promise.
              </p>
              {primaryArea.costGuideLink && (
                <p>
                  For the full breakdown, read our guide:{" "}
                  <Link href={primaryArea.costGuideLink.href}>
                    {primaryArea.costGuideLink.anchor}
                  </Link>
                  .
                </p>
              )}
            </>
          )}

          {(state || areas.length > 0 || relatedGuides.length > 0 || relatedTools.length > 0) && (
            <>
              <h2>Related Guides &amp; Tools</h2>
              <ul>
                {state && (
                  <li><Link href={`/attorneys/${state.slug}`}>{state.name} attorneys guide — fees, courts and legal aid</Link></li>
                )}
                {areas.map((p) => (
                  <li key={p.slug}><Link href={`/${p.slug}`}>{p.title} — fees, FAQs and what to ask</Link></li>
                ))}
                {primaryArea?.costGuideLink && (
                  <li><Link href={primaryArea.costGuideLink.href}>{primaryArea.costGuideLink.anchor}</Link></li>
                )}
                {relatedGuides.map((p) => (
                  <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
                ))}
                {relatedTools.map((tool) => (
                  <li key={tool.slug}><Link href={`/tools/${tool.slug}`}>{tool.name}</Link> — {tool.short}</li>
                ))}
              </ul>
            </>
          )}

          <h2>Frequently Asked Questions</h2>
          <Faq items={faqItems} />

          <h2>Client Reviews</h2>
          <Reviews slug={attorney.slug} attorneyName={attorney.name} />

          {state && (sameCity.length > 0 || otherCities.length > 0) && (
            <>
              <h2>More Attorneys in {state.name}</h2>
              {sameCity.length > 0 && (
                <>
                  <h3>In {attorney.city}</h3>
                  <ul>
                    {sameCity.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/attorney/${a.slug}`}>{a.name}</Link>
                        {a.firm ? ` — ${a.firm}` : ""}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {otherCities.length > 0 && (
                <>
                  <h3>In other {state.name} cities</h3>
                  <ul>
                    {otherCities.map((a) => (
                      <li key={a.slug}>
                        <Link href={`/attorney/${a.slug}`}>{a.name}</Link> —{" "}
                        {a.city}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p>
                <Link href={`/attorneys/${state.slug}`}>
                  See all {state.name} attorneys →
                </Link>
              </p>
            </>
          )}

          <div className="disclaimer">{DISCLAIMER}</div>
          <DevCta />
          <div className="cta-banner">
            <h2>Are You {attorney.name}?</h2>
            <p>
              Claim this profile to update your information, add a photo, and
              respond to reviews — free.
            </p>
            <Link href={`/claim/${attorney.slug}`} className="btn btn-navy">
              Claim This Profile — Free
            </Link>
          </div>
          <p className="center">
            {state ? (
              <Link href={`/attorneys/${state.slug}`}>
                ← Back to {state.name} attorneys
              </Link>
            ) : (
              <Link href="/attorneys">← Browse all 50 states</Link>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
