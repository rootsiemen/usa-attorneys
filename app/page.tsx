import Link from "next/link";
import type { Metadata } from "next";
import { SITE_URL, SITE_NAME, ALL_STATES, PRACTICE_AREAS } from "@/lib/data";
import { StateSearch } from "@/components/StateSearch";
import { DevCta } from "@/components/DevCta";
import { JsonLd } from "@/components/JsonLd";
import { getAllPostSummariesMerged, formatPostDate } from "@/lib/posts";
import { getAttorneyCount, getAttorneysByPractice } from "@/lib/attorneys-db";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Find a Qualified Attorney Near You`,
  description:
    "Find qualified attorneys in all 50 states. Browse by practice area — injury, divorce, criminal defense, immigration & more.",
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: `${SITE_NAME} — Find a Qualified Attorney Near You`,
    description:
      "Browse attorneys by state and practice area. Free directory — attorneys can claim and list their firms.",
    url: SITE_URL,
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

// Refresh periodically so admin-panel articles appear in
// "Latest from the Blog" without a redeploy.
export const revalidate = 3600;

function practiceLabel(slug?: string) {
  if (!slug) return null;
  return PRACTICE_AREAS.find((p) => p.slug === slug)?.shortTitle ?? null;
}

function stateName(slug?: string) {
  if (!slug) return null;
  return ALL_STATES.find((s) => s.slug === slug)?.name ?? slug;
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default async function HomePage() {
  // Independent reads — run them in parallel instead of three
  // sequential Turso round trips per render.
  const [allSummaries, attorneyCount, featuredAll] = await Promise.all([
    getAllPostSummariesMerged(),
    getAttorneyCount(),
    getAttorneysByPractice("personal-injury-lawyer", 6),
  ]);
  const latestPosts = allSummaries.slice(0, 3);
  const featured = featuredAll.filter((a) => a.phone);

  const homeFaqs = [
    {
      q: "Is USA Attorneys free to use?",
      a: "Yes. Searching the directory, viewing attorney profiles, and using the legal calculators are completely free, and attorneys can list their firm for free. You do not need an account to search or to contact an attorney.",
    },
    {
      q: "How do I find a lawyer near me?",
      a: "Choose your state or the practice area that matches your case, compare attorney profiles — firm, city, phone, website, and years licensed — then contact the attorney directly. Most visitors start from the state and practice-area pages above.",
    },
    {
      q: "How much does a lawyer cost?",
      a: "It depends on the case. Many personal injury, workers' compensation, and disability lawyers work on contingency, meaning you pay a percentage of what you win and nothing up front. Others charge flat fees or hourly rates. Our blog publishes cost guides for common case types, and the free tools above estimate settlements and fees.",
    },
    {
      q: "How can I check that a lawyer is licensed?",
      a: "Every attorney must be licensed by their state bar, and you can confirm a lawyer's standing through your state bar's official directory. The American Bar Association's website links to the licensing agency for every state.",
    },
    {
      q: "Where does the attorney information on this site come from?",
      a: "Profiles are compiled from public records, including state bar directories and firm websites. Attorneys can claim a profile to correct or expand it. A listing is information only — it is not a recommendation or endorsement of any lawyer.",
    },
    {
      q: "I am an attorney. How do I get listed?",
      a: "Listing is free. Claim your existing profile or submit your firm through the List Your Firm page, and your profile will appear on your state's and practice area's pages, where clients search.",
    },
  ];
  const homeFaqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
          description:
            "Directory of attorneys across all 50 US states and major practice areas.",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/icon.svg`,
          description:
            "Free directory of attorneys across all 50 US states and major practice areas.",
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "contact@usaattorneys.company",
          },
        }}
      />
      <JsonLd data={homeFaqLd} />

      {/* ============ HERO ============ */}
      <section className="hero-light">
        <div className="container">
          <div className="hero-copy">
            <p className="kicker">Free U.S. Attorney Directory</p>
            <h1>
              Find the Right Attorney. <em>Without the Guesswork.</em>
            </h1>
            <p className="sub">
              Browse qualified attorneys in all 50 states — personal injury,
              divorce, criminal defense, immigration, and more. Free to search,
              free to list.
            </p>
            <div className="trust-cards">
              <div className="trust-card">
                <div className="t-icon">
                  <svg width="18" height="18" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </div>
                <strong>Free for Everyone</strong>
                <span>
                  Searching is always free — and attorneys can claim a basic
                  listing at no cost.
                </span>
              </div>
              <div className="trust-card">
                <div className="t-icon">
                  <svg width="18" height="18" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </div>
                <strong>All 50 States Covered</strong>
                <span>
                  Licensing, courts, and procedures differ by state — start
                  with yours.
                </span>
              </div>
              <div className="trust-card">
                <div className="t-icon">
                  <svg width="18" height="18" aria-hidden="true">
                    <use href="#i-check" />
                  </svg>
                </div>
                <strong>Clearly Labelled Listings</strong>
                <span>
                  Profiles built from public records are labelled
                  &quot;Unclaimed&quot; until the firm claims and verifies
                  its own listing.
                </span>
              </div>
            </div>
          </div>
          <div className="search-panel">
            <StateSearch />
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <div className="stat-band">
        <div className="container">
          <div className="stat-grid">
            <div>
              <div className="stat-num">
                {attorneyCount > 0 ? attorneyCount.toLocaleString() : "700+"}
              </div>
              <div className="stat-label">Attorneys Listed</div>
            </div>
            <div>
              <div className="stat-num">50</div>
              <div className="stat-label">States Covered</div>
            </div>
            <div>
              <div className="stat-num">16</div>
              <div className="stat-label">Practice Areas</div>
            </div>
            <div>
              <div className="stat-num">$0</div>
              <div className="stat-label">Cost to Search</div>
            </div>
          </div>
        </div>
      </div>

      {/* ============ HIGH-INTEREST GUIDES ============ */}
      <section className="section-light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Read Before You Sign Anything</span>
            <h2>One Wrong Number Can Cost You Thousands</h2>
            <p>
              Insurers count on you not knowing the math. Check the payout,
              the fees, and the lawyer — before you sign or settle.
            </p>
          </div>
          <div className="grid-3">
            <Link
              href="/tools/car-accident-settlement-calculator"
              className="card"
            >
              <span className="card-eyebrow">Free Calculator</span>
              <h3>What Is Your Injury Claim REALLY Worth?</h3>
              <p>
                Estimate your settlement range from your medical bills, lost
                wages, and injury severity — before you talk to an insurer.
              </p>
              <span className="card-link">Calculate my estimate →</span>
            </Link>
            <Link
              href="/blog/average-car-accident-settlement-2026"
              className="card"
            >
              <span className="card-eyebrow">2026 Payout Guide</span>
              <h3>Your First Settlement Offer Is Probably Too Low</h3>
              <p>
                See how car accident payouts change by injury type — and why
                the first offer is rarely the full story.
              </p>
              <span className="card-link">See the payout math →</span>
            </Link>
            <Link href="/blog/how-to-choose-personal-injury-lawyer" className="card">
              <span className="card-eyebrow">Hiring Checklist</span>
              <h3>7 Questions That Expose a Bad Lawyer Before You Hire</h3>
              <p>
                Fees, experience, communication, and case strategy — the
                questions that reveal weak experience, hidden fees, and poor communication.
              </p>
              <span className="card-link">Read the checklist →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PRACTICE AREAS ============ */}
      <section className="section-light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Practice Areas</span>
            <h2>What Kind of Lawyer Do You Need?</h2>
            <p>
              Start with your legal issue — each guide explains what the
              attorney does, typical fees, and when to hire one.
            </p>
          </div>
          <ul className="areas">
            {PRACTICE_AREAS.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`}>
                  <h3>{p.title}</h3>
                  <p>{p.intro.slice(0, 120)}…</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ FEATURED ATTORNEYS ============ */}
      {featured.length > 0 && (
        <section className="section-light band-sage">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Featured Attorneys</span>
              <h2>Attorneys Ready to Help</h2>
              <p>
                Real, listed attorneys across the country — call directly or
                view the full profile.
              </p>
            </div>
            <ul className="attorney-rows">
              {featured.map((a) => (
                <li key={a.slug}>
                  <span className="attorney-avatar" aria-hidden="true">
                    {initials(a.name)}
                  </span>
                  <div className="who">
                    <h3>
                      <Link href={`/attorney/${a.slug}`}>{a.name}</Link>
                    </h3>
                    <p>
                      {[a.city, stateName(a.state)]
                        .filter(Boolean)
                        .join(", ")}
                    </p>
                    {(a.firm || practiceLabel(a.practiceAreas?.[0])) && (
                      <p>
                        {[a.firm, practiceLabel(a.practiceAreas?.[0])]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="actions">
                    <a
                      className="call"
                      href={`tel:+1${a.phone.replace(/\D/g, "")}`}
                    >
                      <svg width="16" height="16" aria-hidden="true">
                        <use href="#i-phone" />
                      </svg>
                      {a.phone}
                    </a>
                    <Link
                      className="profile-link"
                      href={`/attorney/${a.slug}`}
                    >
                      View Profile →
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
            <div className="center mt-2">
              <Link href="/attorneys" className="btn btn-gold">
                Browse All Attorneys
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ============ HOW IT WORKS ============ */}
      <section className="section-light band-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How It Works</span>
            <h2>Three Steps to the Right Lawyer</h2>
          </div>
          <div className="steps steps-light">
            <div className="step">
              <h3>Pick your state &amp; issue</h3>
              <p>
                Choose your state and the practice area that matches your
                legal problem — from DUI to divorce to business law.
              </p>
            </div>
            <div className="step">
              <h3>Learn what to expect</h3>
              <p>
                Read plain-English guides on fees, timelines, and the
                questions to ask before you hire anyone.
              </p>
            </div>
            <div className="step">
              <h3>Connect with a firm</h3>
              <p>
                Call the attorney directly — no middlemen, no referral fees,
                no lead-selling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ BROWSE BY STATE ============ */}
      <section className="section-light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Browse by State</span>
            <h2>Find Attorneys in Your State</h2>
            <p>
              Attorney licensing and laws vary by state — start with yours.
            </p>
          </div>
          <ul className="states">
            {ALL_STATES.map((s) => (
              <li key={s.slug}>
                <Link href={`/attorneys/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ BLOG (light band) ============ */}
      {latestPosts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>Latest from the Blog</h2>
            <p className="lead">
              Fresh legal guides — how to hire the right lawyer, what it
              costs, and what to do when trouble hits.
            </p>
            <div className="grid-3">
              {latestPosts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
                  <span className="card-eyebrow">{p.practiceAreaTitle}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description.slice(0, 140)}…</p>
                  <div className="post-meta">
                    <span>{formatPostDate(p.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{p.readingMinutes} min read</span>
                  </div>
                  <span className="card-link">Read article →</span>
                </Link>
              ))}
            </div>
            <div className="center mt-2">
              <Link href="/blog" className="btn btn-navy">
                View All Articles
              </Link>
            </div>
            <div className="mt-2">
              <DevCta />
            </div>
          </div>
        </section>
      )}

      {/* ============ FAQ ============ */}
      <section className="section-light">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Good to Know</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-section">
            {homeFaqs.map((f, i) => (
              <div key={i} className="faq-item">
                <h3>{f.q}</h3>
                {f.q.startsWith("How can I check") ? (
                  <p>
                    Every attorney must be licensed by their state bar, and
                    you can confirm a lawyer&apos;s standing through your
                    state bar&apos;s official directory. The{" "}
                    <a
                      href="https://www.americanbar.org"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      American Bar Association&apos;s website
                    </a>{" "}
                    links to the licensing agency for every state.
                  </p>
                ) : (
                  <p>{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ATTORNEY CTA ============ */}
      <section className="section-light cta-band band-gold">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">For Attorneys</span>
            <h2>Are You an Attorney?</h2>
            <p>
              Claim your free listing on USA Attorneys and get found by
              clients searching in your state and practice area. Takes two
              minutes — no fees, no catch.
            </p>
          </div>
          <Link href="/list-your-firm" className="btn">
            List Your Firm — Free
          </Link>
        </div>
      </section>
    </>
  );
}
