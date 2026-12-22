import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SITE_URL,
  SITE_NAME,
  PRACTICE_AREAS,
  ALL_STATES,
  getPractice,
  type Attorney,
} from "@/lib/data";
import {
  getAttorneysByPractice,
  getAttorneysByState,
} from "@/lib/attorneys-db";
import {
  getAllPostSlugs,
  getPostMerged,
  getAllPostSummariesMerged,
  formatPostDate,
} from "@/lib/posts";
import { DevCta } from "@/components/DevCta";
import { JsonLd } from "@/components/JsonLd";
import { capDescription } from "@/lib/seo";
import { PRIMARY_SOURCES } from "@/lib/primary-sources";

const DISCLAIMER =
  "This article is for general information only and is not legal advice. For advice about your situation, consult a licensed attorney in your state.";

/** Sidebar attorney-card helpers (same rendering as the state pages). */
const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

const practiceLabel = (slug?: string) => {
  if (!slug) return undefined;
  const p = PRACTICE_AREAS.find((x) => x.slug === slug);
  return p ? p.shortTitle : undefined;
};

/** External source links cited in the article body (unique, capped). */
function sourceLinks(html: string): { href: string; label: string }[] {
  const seen = new Set<string>();
  const out: { href: string; label: string }[] = [];
  const re = /<a[^>]+href="(https?:\/\/[^"]+)"/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null && out.length < 8) {
    const href = m[1].replace(/&amp;/g, "&");
    let host = "";
    try { host = new URL(href).hostname.replace(/^www\./, ""); } catch { continue; }
    if (host === "usaattorneys.company" || seen.has(href)) continue;
    seen.add(href);
    out.push({ href, label: host });
  }
  return out;
}

/** First <img> URL in the rendered article body, if any. */
function firstContentImage(html: string): string | undefined {
  const m = html.match(/<img[^>]+src="([^"]+)"/);
  // The src attribute is HTML-escaped in the rendered markup (&amp;);
  // decode it so og:image and the Article schema carry the real URL —
  // validators flag the entity-escaped form.
  return m ? m[1].replace(/&amp;/g, "&") : undefined;
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

// Admin-panel (database) articles are not known at build time; render
// them on demand and refresh cached pages regularly so new articles
// go live without a deploy.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPostMerged((await params).slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  const displayTitle = post.metaTitle || post.title;
  // If the layout template's " | USA Attorneys" suffix would push the
  // rendered <title> past 65 chars, use an absolute title without it
  // (the visible H1 is unchanged either way).
  const title: Metadata["title"] =
    (displayTitle + ` | ${SITE_NAME}`).length > 65
      ? { absolute: displayTitle }
      : displayTitle;
  // Meta descriptions are capped at 160 chars on a word boundary —
  // this also caps an explicit DB meta description when one is set.
  const description = capDescription(post.description);
  // Share image: explicit OG image, else the first image in the body,
  // else the site's default generated OG image (previous behaviour).
  const shareImage = post.ogImage || firstContentImage(post.html);
  return {
    title,
    description,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${displayTitle} | ${SITE_NAME}`,
      description,
      url,
      type: "article",
      images: shareImage
        ? [{ url: shareImage, alt: post.title }]
        : [
            {
              url: "/opengraph-image",
              width: 1200,
              height: 630,
              alt: "USA Attorneys",
            },
          ],
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${displayTitle} | ${SITE_NAME}`,
      description,
      images: [shareImage || "/opengraph-image"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPostMerged((await params).slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const practice = getPractice(post.practiceArea);
  const stateInfo = post.state
    ? ALL_STATES.find((s) => s.slug === post.state)
    : undefined;

  const allPosts = await getAllPostSummariesMerged();
  // Related posts: a rotating window over the posts that follow this
  // one in the archive ordering (same practice area first). Always
  // taking the first 3 posts of a category concentrated every related
  // link on the newest posts and left older ones with the /blog index
  // as their only incoming link; starting the window at this post's
  // own position spreads links across the whole archive. The block is
  // filled up to 3 from the full archive so it always shows a full row.
  const windowAfter = <T extends { slug: string }>(
    list: T[],
    selfSlug: string,
    n: number
  ): T[] => {
    const idx = list.findIndex((p) => p.slug === selfSlug);
    const others = list.filter((p) => p.slug !== selfSlug);
    if (idx === -1 || others.length <= n) return others.slice(0, n);
    const start = idx % others.length;
    return Array.from(
      { length: n },
      (_, i) => others[(start + i) % others.length]
    );
  };
  const related = windowAfter(
    allPosts.filter((p) => p.practiceArea === post.practiceArea),
    post.slug,
    3
  );
  const fill = windowAfter(allPosts, post.slug, 6).filter(
    (p) => !related.some((r) => r.slug === p.slug)
  );
  const relatedFallback = [...related, ...fill].slice(0, 3);

  // Sidebar: a compact attorneys box beside the article (right side).
  // With a state on the post: that state's attorneys, the ones handling
  // this article's practice area first. Without a state: the practice
  // area's attorneys. Capped at 10, with a "view all" link underneath.
  const SIDEBAR_LIMIT = 10;
  let sidebarAttorneys: Attorney[] = [];
  let sidebarTitle = "";
  let sidebarSub = "";
  let sidebarHref = "/attorneys";
  if (stateInfo) {
    const inState = await getAttorneysByState(stateInfo.slug);
    const matching = inState.filter((a) =>
      a.practiceAreas.includes(post.practiceArea)
    );
    const rest = inState.filter((a) => !matching.includes(a));
    sidebarAttorneys = [...matching, ...rest].slice(0, SIDEBAR_LIMIT);
    sidebarTitle = `Attorneys in ${stateInfo.name}`;
    sidebarSub = practice
      ? `${practice.shortTitle} and other practice areas — tap a profile to contact an attorney.`
      : "Tap a profile to contact an attorney.";
    sidebarHref = `/attorneys/${stateInfo.slug}`;
  } else if (practice) {
    sidebarAttorneys = await getAttorneysByPractice(
      practice.slug,
      SIDEBAR_LIMIT
    );
    sidebarTitle = `${practice.shortTitle} Attorneys`;
    sidebarSub =
      "Attorneys who handle cases like these — tap a profile to contact one.";
    sidebarHref = `/${practice.slug}`;
  }

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${SITE_URL}/blog`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const heroImage = post.ogImage || firstContentImage(post.html);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: capDescription(post.description),
    url,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon.svg` },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(heroImage ? { image: heroImage } : {}),
  };

  const faqs = post.faqs ?? [];
  const bodySources = sourceLinks(post.html);
  const curated = PRIMARY_SOURCES[post.slug] ?? [];
  const seenHrefs = new Set(curated.map((s) => s.href));
  const sources = [
    ...curated,
    ...bodySources.filter((s) => !seenHrefs.has(s.href)),
  ].slice(0, 8);
  const hasSourcesSection = /<h[23][^>]*>\s*Sources\b/i.test(post.html);
  const faqLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <JsonLd data={articleLd} />
      {faqLd && <JsonLd data={faqLd} />}

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep" aria-hidden="true">
              ›
            </span>
            <Link href="/blog">Blog</Link>
            <span className="sep" aria-hidden="true">
              ›
            </span>
            <span aria-current="page">{post.title}</span>
          </nav>
          <div className="post-tags">
            {practice && (
              <Link href={`/${practice.slug}`} className="tag">
                {practice.shortTitle}
              </Link>
            )}
            {stateInfo && (
              <Link href={`/attorneys/${stateInfo.slug}`} className="tag">
                {stateInfo.name}
              </Link>
            )}
          </div>
          <h1>{post.title}</h1>
          <p className="post-meta">
            {formatPostDate(post.date)} · {post.readingMinutes} min read ·
            Editorial responsibility: Muhammad Raza Haider (
            <Link href="/editorial-policy">editorial policy</Link>)
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="article-layout">
            <div className="article-main">
              <article
                className="prose article-body"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />

              {faqs.length > 0 && (
                <section className="faq-section">
                  <h2>Frequently Asked Questions</h2>
                  {faqs.map((f, i) => (
                    <div key={i} className="faq-item">
                      <h3>{f.q}</h3>
                      <p>{f.a}</p>
                    </div>
                  ))}
                </section>
              )}

              <div className="notice">
                <h2 style={{ marginTop: 0 }}>Sources &amp; methodology</h2>
                <p>
                  Figures in this article are estimates drawn from the public
                  sources cited below and in the text — court filings,
                  settlement announcements, and official guidance where
                  available. Settlement amounts vary with the facts of each
                  case, liability, insurance limits, and state law, so treat
                  every range as an estimate, not a promise. See our{" "}
                  <Link href="/editorial-policy">editorial policy</Link> for how
                  we research, check, and correct articles.
                </p>
                {sources.length > 0 ? (
                  <ul>
                    {sources.map((s) => (
                      <li key={s.href}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : hasSourcesSection ? (
                  <p>
                    The specific announcements, filings, and guidance behind
                    the figures are named in the Sources section above.
                  </p>
                ) : (
                  <p>
                    This article does not yet link external primary sources;
                    check the relevant court or agency source before relying
                    on any figure.
                  </p>
                )}
              </div>

              <div className="disclaimer">
                <strong>Legal disclaimer:</strong> {DISCLAIMER}
              </div>

              {(practice || stateInfo) && (
                <div className="related-links">
                  <h2>Keep exploring</h2>
                  <ul>
                    {practice && (
                      <li>
                        <Link href={`/${practice.slug}`}>
                          {practice.title} — fees, FAQs & what to ask
                        </Link>
                      </li>
                    )}
                    {stateInfo && (
                      <li>
                        <Link href={`/attorneys/${stateInfo.slug}`}>
                          Attorneys in {stateInfo.name}
                        </Link>
                      </li>
                    )}
                    <li>
                      <Link href="/attorneys">
                        Browse attorneys in all 50 states
                      </Link>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {sidebarAttorneys.length > 0 && (
              <aside className="state-contacts article-side">
                <h2>{sidebarTitle}</h2>
                <p className="contacts-sub">{sidebarSub}</p>
                <ul className="state-contact-list">
                  {sidebarAttorneys.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/attorney/${a.slug}`}
                        className="state-contact"
                      >
                        <span className="attorney-avatar" aria-hidden="true">
                          {initials(a.name)}
                        </span>
                        <span className="sc-body">
                          <span className="sc-name">{a.name}</span>
                          <span className="sc-firm">
                            {a.firm ? `${a.firm} · ` : ""}
                            {a.city}
                          </span>
                          {practiceLabel(a.practiceAreas[0]) && (
                            <span className="sc-practice">
                              {practiceLabel(a.practiceAreas[0])}
                            </span>
                          )}
                          {a.phone && (
                            <span className="sc-phone">{a.phone}</span>
                          )}
                          {a.claimed ? (
                            <span className="sc-badge claimed">✓ Claimed</span>
                          ) : (
                            <span className="sc-badge unclaimed">
                              Unclaimed
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="article-side-more">
                  <Link href={sidebarHref}>View all attorneys →</Link>
                </p>
              </aside>
            )}
          </div>

          <div className="container" style={{ maxWidth: 800, padding: 0 }}>
            {relatedFallback.length > 0 && (
              <div className="related-posts">
                <h2>Related articles</h2>
                <div className="grid-3">
                  {relatedFallback.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/blog/${p.slug}`}
                      className="card"
                    >
                      <span className="card-eyebrow">
                        {p.practiceAreaTitle}
                      </span>
                      <h3>{p.title}</h3>
                      <span className="card-link">Read article →</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <DevCta />
          </div>
        </div>
      </section>
    </>
  );
}
