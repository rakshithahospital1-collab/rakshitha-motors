import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";

import { siteInfo } from "@/data/site";

/** Rakshitha brand mark (vector). `tone="light"` renders the wordmark in white for dark backgrounds. */
export function RakshithaLogo({ tone = "light", className = "" }: { tone?: "light" | "color"; className?: string }) {
  return (
    <img
      className={`rakshitha-logo ${className}`}
      src={tone === "light" ? "/rakshitha-logo-light.svg" : "/rakshitha-logo.svg"}
      alt="Rakshitha"
      width={211}
      height={43}
    />
  );
}

/**
 * Official Hero MotoCorp logo, if the dealer-kit file is placed at public/hero-logo.png.
 * Until then a plain text wordmark is shown.
 */
export function HeroLogo({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span className={`hero-logo ${loaded ? "hero-logo--image" : ""} ${className}`}>
      <img ref={imgRef} src={siteInfo.logoPath} alt="Hero MotoCorp" hidden={!loaded} onLoad={() => setLoaded(true)} />
      {!loaded ? <span className="hero-logo__fallback">Hero MotoCorp</span> : null}
    </span>
  );
}

export function CoBrand({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <Link to="/" className={`co-brand co-brand--${variant}`} aria-label={`${siteInfo.name}, authorized Hero MotoCorp dealer — home`}>
      <span className="co-brand__main">
        <RakshithaLogo tone={variant === "header" ? "color" : "light"} />
        <span className="co-brand__motors">Motors</span>
      </span>
      <span className="co-brand__divider" aria-hidden="true" />
      <span className="co-brand__dealer">
        <span className="co-brand__label">Authorized dealer</span>
        <HeroLogo />
      </span>
    </Link>
  );
}

/** Decorative four-point star inspired by the Rakshitha mark. */
export function BrandStar({ className = "" }: { className?: string }) {
  return (
    <svg className={`brand-star ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path fill="#F09437" d="M48 4 C46 30 34 44 2 48 L48 48 Z" />
      <path fill="#413E8D" d="M52 4 C54 30 66 44 98 48 L52 48 Z" />
      <path fill="#1C8BC9" d="M48 96 C46 70 34 56 2 52 L48 52 Z" />
      <path fill="#EA4A3E" d="M52 96 C54 70 66 56 98 52 L52 52 Z" />
    </svg>
  );
}
