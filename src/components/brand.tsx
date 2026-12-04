import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import { siteInfo } from "@/data/site";

/**
 * Co-branded lockup: official Hero MotoCorp logo + "Rakshitha Motors · Authorized Dealer".
 * Drop the official dealer logo file at public/hero-logo.png (from the Hero dealer branding kit).
 * Until then a plain "HERO" wordmark is shown.
 */
export function HeroLogo({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`hero-logo ${className}`}>
      <img
        ref={imgRef}
        src={siteInfo.logoPath}
        alt="Hero MotoCorp"
        hidden={!loaded}
        onLoad={() => setLoaded(true)}
      />
      {!loaded ? <span className="hero-logo__fallback">HERO</span> : null}
    </span>
  );
}

export function CoBrand({ variant = "header" }: { variant?: "header" | "footer" | "hero" }) {
  return (
    <Link to="/" className={`co-brand co-brand--${variant}`} aria-label={`${siteInfo.name}, authorized Hero MotoCorp dealer — home`}>
      <HeroLogo />
      <span className="co-brand__divider" aria-hidden="true" />
      <span className="co-brand__dealer">
        <span className="co-brand__label">Authorized Dealer</span>
        <span className="co-brand__name">{siteInfo.name}</span>
      </span>
    </Link>
  );
}
