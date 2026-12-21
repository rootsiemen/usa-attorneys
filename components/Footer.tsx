import Link from "next/link";
import { PRACTICE_AREAS, ALL_STATES } from "@/lib/data";
import { CookieSettingsButton } from "@/components/CookieConsent";

export function Footer() {
  const topPractices = PRACTICE_AREAS.slice(0, 6);
  const topStates = ALL_STATES.slice(0, 6);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <svg width="22" height="22" aria-hidden="true">
                <use href="#i-court" />
              </svg>
              <span className="brand-name">
                USA <span>Attorneys</span>
              </span>
            </Link>
            <p>
              Helping Americans find qualified attorneys in every state and
              practice area. Free directory — attorneys can claim and list
              their firms.
            </p>
          </div>
          <div>
            <h3>Practice Areas</h3>
            <ul>
              {topPractices.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Popular States</h3>
            <ul>
              {topStates.map((s) => (
                <li key={s.slug}>
                  <Link href={`/attorneys/${s.slug}`}>
                    {s.name} Attorneys
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/list-your-firm">List Your Firm</Link>
              </li>
              <li>
                <Link href="/tools">Free Legal Calculators</Link>
              </li>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
              <li>
                <Link href="/editorial-policy">Editorial Policy</Link>
              </li>
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 USA Attorneys. All rights reserved.</span>
          <span>
            General legal information only — not legal advice. See our{" "}
            <Link href="/terms">Terms</Link>.
          </span>
        </div>
      </div>
    </footer>
  );
}
