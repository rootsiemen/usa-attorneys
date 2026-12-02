import { NextResponse, type NextRequest } from "next/server";

/**
 * Edge-cache headers for public content.
 *
 * The Worker origin is slow (multi-second TTFB when every request
 * re-renders and re-queries the database), so public HTML is marked
 * cacheable at the edge: Cloudflare serves the cached copy and only
 * re-checks with the origin once an hour, serving stale content while
 * it revalidates. Auth, admin, API and claim flows are never cached,
 * and neither are responses for signed-in users (session cookie
 * present) — public page HTML itself is identical for anonymous
 * visitors because auth state is resolved client-side.
 */

const EXCLUDED_PREFIXES = [
  "/admin",
  "/api",
  "/login",
  "/forgot-password",
  "/reset-password",
  "/claim",
];

const STATIC_ASSETS = new Set([
  "/icon.svg",
  "/favicon.ico",
  "/apple-icon.png",
  "/opengraph-image",
]);

const SESSION_COOKIES = [
  "next-auth.session-token",
  "__Secure-next-auth.session-token",
];

const CANONICAL_HOST = "usaattorneys.company";

export function middleware(req: NextRequest) {
  // Canonical host/scheme enforcement. The zone serves the site with a
  // 200 on http:// and on www. instead of redirecting, so the sitemap
  // (and every page) is reachable at four different URLs; auditors
  // count each page as present in "multiple sitemaps" and the http/www
  // copies duplicate the content. Send every request on the production
  // hosts to https://usaattorneys.company — 301 for GET/HEAD, 308 for
  // other methods so POST bodies survive. Scoped strictly to the two
  // production hostnames: workers.dev previews and local dev are
  // untouched.
  const { hostname, protocol } = req.nextUrl;
  if (hostname === CANONICAL_HOST || hostname === `www.${CANONICAL_HOST}`) {
    if (hostname !== CANONICAL_HOST || protocol !== "https:") {
      const url = req.nextUrl.clone();
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      url.port = "";
      return NextResponse.redirect(
        url,
        req.method === "GET" || req.method === "HEAD" ? 301 : 308
      );
    }
  }

  const res = NextResponse.next();
  if (req.method !== "GET") return res;
  const { pathname } = req.nextUrl;

  // Brand/static assets: cache for a year, never revalidate.
  if (STATIC_ASSETS.has(pathname)) {
    res.headers.set(
      "Cache-Control",
      "public, max-age=31536000, immutable"
    );
    return res;
  }

  const excluded = EXCLUDED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
  if (excluded) return res;

  if (SESSION_COOKIES.some((c) => req.cookies.has(c))) return res;

  res.headers.set(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400"
  );
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
