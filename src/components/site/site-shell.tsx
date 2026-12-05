import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { COMPANY, FULL_DISCLAIMER, NAVIGATION } from "@/components/site/site-data";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

function BrandLockup({ footer = false }: { footer?: boolean }) {
  return (
    <Link className={`brand-lockup${footer ? " brand-lockup--footer" : ""}`} to="/" aria-label={`${COMPANY.name} home`}>
      <img className="brand-logo" src="/logo.svg" alt="" width="44" height="44" />
      <span className="brand-wordmark">
        <strong>Smart<em>Net</em> Choice</strong>
        <small>INDEPENDENT SERVICE ASSISTANCE</small>
      </span>
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="site-header-main">
          <BrandLockup />
          <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " is-open" : ""}`}>
            {NAVIGATION.map((item) => (
              <Link
                key={item.to}
                className="site-nav-link"
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="site-header-actions">
            <Button asChild className="site-header-cta" size="sm">
              <a href={COMPANY.phoneHref} aria-label={`Call ${COMPANY.phone}`}>
                <Phone aria-hidden="true" />
                <span className="cta-full">Call {COMPANY.phone}</span>
                <span className="cta-short">Call us</span>
              </a>
            </Button>
            <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="site-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="outline"
          >
            {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLockup footer />
            <p className="footer-description">
              Independent guidance and informational support for internet, broadband, Wi-Fi and cable TV services.
            </p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <ul>
              <li><Link to="/internet">Internet services</Link></li>
              <li><Link to="/cable-tv">Cable TV</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact &amp; FAQs</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Contact</h2>
            <ul>
              <li><span>{COMPANY.legalName}</span></li>
              <li><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
              <li><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
              <li><a href={COMPANY.url}>{COMPANY.domain}</a></li>
            </ul>
          </div>
        </div>
        <p className="footer-disclaimer">{FULL_DISCLAIMER}</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY.name}</span>
          <span><Link to="/privacy-policy">Privacy</Link> &nbsp;·&nbsp; <Link to="/terms">Terms</Link> &nbsp;·&nbsp; <Link to="/disclaimer">Disclaimer</Link></span>
        </div>
      </div>
    </footer>
  );
}