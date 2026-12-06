import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Wrench,
  X,
  Youtube,
} from "lucide-react";

import { CoBrand } from "@/components/brand";
import { DemoTag } from "@/components/dealer-sections";
import { captureAttribution, track } from "@/lib/leads";
import { Button } from "@/components/ui/button";
import { navItems, pageCopy, siteInfo } from "@/data/site";


function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.dataset["reveal"] = "on";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const watch = (scope: ParentNode) => {
      scope.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => observer.observe(element));
    };
    watch(document);

    const mutations = new MutationObserver(() => watch(document));
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);
}

function whatsappHref() {
  const digits = siteInfo.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const recipient = digits.startsWith("91") && digits.length === 12 ? digits : `91${digits}`;
  return `https://wa.me/${recipient}?text=${encodeURIComponent(`Hi ${siteInfo.name}, I have an enquiry.`)}`;
}

function MobileActionBar() {
  const wa = whatsappHref();
  const phone = siteInfo.phone.replace(/[^\d+]/g, "");
  return (
    <nav className="mobile-action-bar" aria-label="Quick contact">
      {phone ? (
        <a href={`tel:${phone}`}><Phone aria-hidden="true" /><span>Call</span></a>
      ) : (
        <Link to="/contact"><Phone aria-hidden="true" /><span>Call</span></Link>
      )}
      {wa ? (
        <a href={wa} target="_blank" rel="noreferrer" className="mobile-action-bar__wa"><MessageCircle aria-hidden="true" /><span>WhatsApp</span></a>
      ) : (
        <Link to="/contact" className="mobile-action-bar__wa"><MessageCircle aria-hidden="true" /><span>WhatsApp</span></Link>
      )}
      <Link to="/services" className="mobile-action-bar__primary"><Wrench aria-hidden="true" /><span>Book Service</span></Link>
    </nav>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useScrollReveal();

  useEffect(() => {
    captureAttribution();
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      const href = anchor?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) track("contact_call", { page: window.location.pathname });
      else if (href.includes("wa.me")) track("contact_whatsapp", { page: window.location.pathname });
      else if (href.includes("google.com/maps")) track("find_location", { page: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const addressText = siteInfo.address || pageCopy.footer.addressPending;
  const mapSearch = siteInfo.address || siteInfo.name;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapSearch)}`;

  return (
    <>
      <header className={`site-header rk-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-header__inner">
          <CoBrand />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.filter((item) => item.to !== "/").map((item) => (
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

      <footer className="rk-footer">
        <div className="rk-footer__bar" aria-hidden="true" />
        <div className="rk-container rk-footer__top">
          <CoBrand variant="footer" />
          <div className="rk-footer__social" aria-label={pageCopy.footer.socialsPending}>
            <span title={pageCopy.footer.socialsPending}><Instagram aria-hidden="true" /></span>
            <span title={pageCopy.footer.socialsPending}><Facebook aria-hidden="true" /></span>
            <span title={pageCopy.footer.socialsPending}><Youtube aria-hidden="true" /></span>
          </div>
        </div>
        <div className="rk-container rk-footer__cols">
          <div>
            <h2>Vehicles</h2>
            <Link to="/motorcycles">Motorcycles</Link>
            <Link to="/scooters">Scooters</Link>
            <Link to="/electric">Vida electric</Link>
          </div>
          <div>
            <h2>Ownership</h2>
            <Link to="/services">Book a service</Link>
            <Link to="/pickup-drop">Pickup &amp; drop</Link>
            <Link to="/exchange">Exchange</Link>
            <Link to="/finance">Finance &amp; EMI</Link>
          </div>
          <div>
            <h2>Dealership</h2>
            <Link to="/about">About us</Link>
            <Link to="/contact">Contact us</Link>
            <Link to="/contact">Find us</Link>
          </div>
          <div>
            <h2>Reach us</h2>
            <a className="rk-footer__detail" href={mapLink} target="_blank" rel="noreferrer">
              <MapPin aria-hidden="true" />
              <span>{addressText}</span>
            </a>
            <p className="rk-footer__detail"><Phone aria-hidden="true" /><span>{siteInfo.phone || pageCopy.footer.phonePending}</span></p>
            <a className="rk-footer__detail" href={`mailto:${siteInfo.email}`}>
              <Mail aria-hidden="true" />
              <span>{siteInfo.email}</span>
            </a>
            <p className="rk-footer__detail rk-footer__detail--plain"><span>{siteInfo.hours || pageCopy.footer.hoursPending}</span></p>
          </div>
        </div>
        <div className="rk-container rk-footer__legal">
          <p>{siteInfo.disclaimer}</p>
          <span>© {new Date().getFullYear()} {siteInfo.name}</span>
        </div>
      </footer>

      {whatsappHref() ? (
        <a className="whatsapp-float" href={whatsappHref() ?? undefined} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
          <MessageCircle aria-hidden="true" />
        </a>
      ) : null}

      <MobileActionBar />
      <DemoTag />
    </>
  );
}