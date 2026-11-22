import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  Youtube,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { navItems, pageCopy, siteInfo } from "@/data/site";

function DealerBadge() {
  const [logoAvailable, setLogoAvailable] = useState(false);

  return (
    <div className="dealer-badge">
      <div className="dealer-logo-slot" aria-label="TVS logo placeholder">
        <img
          className="dealer-logo-slot__image"
          src={siteInfo.logoPath}
          alt="TVS Motor Company logo"
          hidden={!logoAvailable}
          onLoad={() => setLogoAvailable(true)}
          onError={() => setLogoAvailable(false)}
        />
        {!logoAvailable ? <span className="dealer-logo-slot__fallback">TVS logo</span> : null}
      </div>
      <span className="dealer-badge__label">Authorized<br />Dealer</span>
    </div>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const addressText = siteInfo.address || pageCopy.footer.addressPending;
  const mapSearch = siteInfo.address || siteInfo.name;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapSearch)}`;

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="brand-lockup" aria-label={`${siteInfo.name} home`}>
            <span className="brand-lockup__mark" aria-hidden="true">RM</span>
            <span className="brand-lockup__name">{siteInfo.name}</span>
          </Link>
          <DealerBadge />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link className="desktop-nav__link" key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Button className="header-cta" asChild>
            <Link to="/motorcycles">{pageCopy.header.testRide}</Link>
          </Button>

          <Button
            className="mobile-menu-toggle"
            variant="outline"
            size="icon"
            aria-label={menuOpen ? pageCopy.controls.closeMenu : pageCopy.controls.openMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen ? (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                className="mobile-nav__link"
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button className="mobile-nav__cta" asChild>
              <Link to="/motorcycles" onClick={() => setMenuOpen(false)}>{pageCopy.header.testRide}</Link>
            </Button>
          </nav>
        ) : null}
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="site-footer__main page-container">
          <div className="site-footer__brand-column">
            <Link to="/" className="brand-lockup brand-lockup--footer">
              <span className="brand-lockup__mark" aria-hidden="true">RM</span>
              <span className="brand-lockup__name">{siteInfo.name}</span>
            </Link>
            <p className="site-footer__descriptor">{siteInfo.descriptor}</p>
            <div className="social-placeholders" aria-label={pageCopy.footer.socialsPending}>
              <span title={pageCopy.footer.socialsPending}><Instagram aria-hidden="true" /></span>
              <span title={pageCopy.footer.socialsPending}><Facebook aria-hidden="true" /></span>
              <span title={pageCopy.footer.socialsPending}><Youtube aria-hidden="true" /></span>
            </div>
          </div>

          <div className="site-footer__column">
            <h2>{pageCopy.footer.addressLabel}</h2>
            <a className="footer-detail" href={mapLink} target="_blank" rel="noreferrer">
              <MapPin aria-hidden="true" />
              <span>{addressText}</span>
            </a>
            <p className="footer-detail"><Phone aria-hidden="true" /><span>{siteInfo.phone || pageCopy.footer.phonePending}</span></p>
            <a className="footer-detail" href={`mailto:${siteInfo.email}`}>
              <Mail aria-hidden="true" />
              <span>{siteInfo.email}</span>
            </a>
          </div>

          <div className="site-footer__column">
            <h2>{pageCopy.footer.hoursLabel}</h2>
            <p>{siteInfo.hours || pageCopy.footer.hoursPending}</p>
            <h2 className="site-footer__subheading">{pageCopy.footer.linksLabel}</h2>
            <div className="footer-links">
              {navItems.slice(0, 5).map((item) => (
                <Link key={item.to} to={item.to}>{item.label}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="site-footer__legal page-container">
          <p>{siteInfo.disclaimer}</p>
          <span>{siteInfo.domain}</span>
        </div>
      </footer>

      <Button
        className="whatsapp-float"
        variant="outline"
        size="icon"
        disabled={!siteInfo.whatsappNumber}
        title={pageCopy.controls.whatsappPending}
        aria-label={pageCopy.controls.whatsappPending}
      >
        <MessageCircle aria-hidden="true" />
      </Button>
    </>
  );
}