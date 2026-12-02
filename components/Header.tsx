import Link from "next/link";
import { AuthButton } from "@/components/AuthButton";

export function Header() {
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <symbol
          id="i-phone"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
        </symbol>
        <symbol
          id="i-check"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 6 9 17l-5-5" />
        </symbol>
        <symbol id="i-court" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2 2 8v2h20V8L12 2zM4 12h3v6H4zm6.5 0h3v6h-3zM17 12h3v6h-3zM2 20h20v2H2z" />
        </symbol>
      </svg>
      <div className="topbar">
        <div className="container">
          <span>
            <strong>USA Attorneys</strong> — America&apos;s Free Attorney
            Directory · 100% Free to Search · 100% Free to List
          </span>
          <span className="topbar-right">
            <Link href="/list-your-firm">Attorneys: List Your Firm Free →</Link>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand">
            <svg width="22" height="22" aria-hidden="true">
              <use href="#i-court" />
            </svg>
            <span className="brand-name">
              USA <span>Attorneys</span>
            </span>
          </Link>
          <nav className="nav" aria-label="Primary">
            <Link href="/attorneys" className="hide-mobile">
              Browse by State
            </Link>
            <Link href="/tools" className="hide-mobile">
              Free Legal Tools
            </Link>
            <Link href="/blog" className="hide-mobile">
              Legal Blog
            </Link>
            <Link href="/about" className="hide-mobile">
              About
            </Link>
            <Link href="/contact" className="hide-mobile">
              Contact
            </Link>
            <AuthButton />
            <Link href="/list-your-firm" className="btn-gold">
              List Your Firm — Free
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
