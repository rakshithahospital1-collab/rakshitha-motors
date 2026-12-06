import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { HeroLogo, RakshithaLogo } from "@/components/brand";
import { DeliveryWall, PriceTeaser, ReviewsSection, TeamSection, TodayStrip } from "@/components/dealer-sections";
import { onRoadBreakdown, rupee } from "@/data/dealer";
import { heroSlides, siteInfo, vehicles, type VehicleCategory } from "@/data/site";

const SLIDE_MS = 7000;

const helpLinks = [
  { label: "Buy a vehicle", to: "/motorcycles" },
  { label: "Book a service", to: "/services" },
  { label: "Exchange", to: "/exchange" },
  { label: "Finance", to: "/finance" },
  { label: "Pickup & drop", to: "/pickup-drop" },
] as const;

const categoryTiles = [
  { label: "Motorcycles", to: "/motorcycles", image: "/images/category-motorcycles.webp" },
  { label: "Scooters", to: "/scooters", image: "/images/category-scooters.webp" },
  { label: "Vida", to: "/electric", image: "/images/category-electric.webp" },
] as const;

const benefits = [
  {
    title: "Finance your ride",
    text: "Plan your EMI and let us handle the paperwork.",
    to: "/finance",
    tone: "indigo",
    size: "tall",
  },
  {
    title: "Exchange your old bike",
    text: "Trade in your two-wheeler towards a new Hero.",
    to: "/exchange",
    tone: "orange",
    size: "short",
  },
  {
    title: "Pickup & drop",
    text: "We collect your vehicle for service and bring it back.",
    to: "/pickup-drop",
    tone: "blue",
    size: "short",
  },
  {
    title: "Genuine Hero service",
    text: "Trained technicians and genuine Hero parts.",
    to: "/services",
    tone: "night",
    size: "tall",
  },
] as const;

function SectionHead({
  label,
  title,
  action,
  dark = false,
}: {
  label: string;
  title: string;
  action?: { label: string; to: string };
  dark?: boolean;
}) {
  return (
    <div className={`rk-head${dark ? " rk-head--dark" : ""}`}>
      <div>
        <p className="rk-label">{label}</p>
        <h2 className="rk-title">{title}</h2>
      </div>
      {action ? (
        <Link to={action.to} className="rk-btn rk-btn--outline">
          {action.label}
          <ArrowUpRight aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % heroSlides.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  const slide = heroSlides[active] ?? heroSlides[0];

  return (
    <section
      className="rk-hero"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((item, index) => (
        <img
          key={item.image}
          className={`rk-hero__image${index === active ? " is-active" : ""}`}
          src={item.image}
          alt={index === active ? item.alt : ""}
          aria-hidden={index === active ? undefined : true}
          fetchPriority={index === 0 ? "high" : "low"}
        />
      ))}
      <div className="rk-hero__shade" aria-hidden="true" />

      <div className="rk-hero__content rk-container" key={active}>
        <p className="rk-hero__eyebrow">{slide.eyebrow}</p>
        <h1 className="rk-hero__title">{slide.title}</h1>
        <p className="rk-hero__text">{slide.description}</p>
        <div className="rk-hero__actions">
          <Link to={slide.primary.to} className="rk-btn rk-btn--ghost">
            {slide.primary.label}
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link to={slide.secondary.to} className="rk-hero__link">
            {slide.secondary.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="rk-hero__thumbs" role="tablist" aria-label="Choose slide">
        {heroSlides.map((item, index) => (
          <button
            key={item.image}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`Slide ${index + 1}: ${item.title}`}
            className={`rk-hero__thumb${index === active ? " is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            <img src={item.image} alt="" loading="lazy" />
            <span className="rk-hero__thumb-bar" style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }} />
          </button>
        ))}
        <p className="rk-hero__count">
          <strong>{active + 1}</strong>/{heroSlides.length}
        </p>
      </div>
    </section>
  );
}

function HelpBar() {
  return (
    <nav className="rk-help" aria-label="How can we help you">
      <div className="rk-help__inner rk-container">
        <p className="rk-help__title">How can we help you?</p>
        <ul>
          {helpLinks.map((item) => (
            <li key={item.to}>
              <Link to={item.to}>
                {item.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function CategoryTiles() {
  return (
    <section className="rk-section rk-section--flush-bottom">
      <div className="rk-container">
        <SectionHead label="Our range" title="Discover your Hero" action={{ label: "Explore all models", to: "/motorcycles" }} />
      </div>
      <div className="rk-tiles">
        {categoryTiles.map((tile) => (
          <Link to={tile.to} className="rk-tile reveal" key={tile.label}>
            <img src={tile.image} alt="" loading="lazy" />
            <span className="rk-tile__shade" aria-hidden="true" />
            <span className="rk-tile__label">{tile.label}</span>
            <span className="rk-tile__go" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

const finderTabs: { key: VehicleCategory; label: string }[] = [
  { key: "Motorcycles", label: "Motorcycles" },
  { key: "Scooters", label: "Scooters" },
  { key: "Electric", label: "Vida" },
];

function FindYourRide() {
  const [category, setCategory] = useState<VehicleCategory>("Motorcycles");
  const list = vehicles.filter((vehicle) => vehicle.category === category);
  const [index, setIndex] = useState(0);
  const current = list[index] ?? list[0];

  function pick(next: VehicleCategory) {
    setCategory(next);
    setIndex(0);
  }

  function step(direction: number) {
    setIndex((value) => (value + direction + list.length) % list.length);
  }

  return (
    <section className="rk-section">
      <div className="rk-container">
        <div className="rk-finder reveal">
          <div className="rk-finder__side">
            <h2 className="rk-finder__title">Find your ride</h2>
            <div className="rk-finder__tabs" role="tablist" aria-label="Vehicle type">
              {finderTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={category === tab.key}
                  className={category === tab.key ? "is-active" : ""}
                  onClick={() => pick(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <ul className="rk-finder__list">
              {list.map((vehicle, itemIndex) => (
                <li key={vehicle.id}>
                  <button type="button" className={itemIndex === index ? "is-active" : ""} onClick={() => setIndex(itemIndex)}>
                    <span>{vehicle.name}</span>
                    <small>{vehicle.engine}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {current ? (
            <div className="rk-finder__stage" key={current.id}>
              <p className="rk-finder__segment">{current.segment}</p>
              <h3 className="rk-finder__name">{current.name}</h3>
              <img className="rk-finder__bike" src={current.cutout} alt={`Illustrative image for ${current.name}`} />
              <div className="rk-finder__foot">
                <div className="rk-finder__nav">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous model">
                    <ArrowLeft />
                  </button>
                  <span>
                    {String(index + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
                  </span>
                  <button type="button" onClick={() => step(1)} aria-label="Next model">
                    <ArrowRight />
                  </button>
                </div>
                <div className="rk-finder__cta">
                  <Link to="/models/$modelId" params={{ modelId: current.id }} className="rk-btn rk-btn--solid">
                    Explore
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                  <Link to="/models/$modelId" params={{ modelId: current.id }} hash="test-ride" className="rk-btn rk-btn--ghost">
                    Test ride
                  </Link>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="rk-section rk-section--soft">
      <div className="rk-container">
        <SectionHead label="Beyond the showroom" title="Make the most of Rakshitha Motors" />
        <div className="rk-bento">
          {benefits.map((item) => (
            <Link to={item.to} key={item.title} className={`rk-bento__card rk-bento__card--${item.tone} rk-bento__card--${item.size} reveal`}>
              <span className="rk-bento__mark" aria-hidden="true" />
              <span className="rk-bento__body">
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </span>
              <span className="rk-bento__more">
                Know more
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModelCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  function scroll(direction: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  }

  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  }

  return (
    <section className="rk-section">
      <div className="rk-container">
        <SectionHead label="Popular at Rakshitha" title="Rides our customers love" />
      </div>
      <div className="rk-carousel">
        <div className="rk-carousel__track rk-container" ref={trackRef} onScroll={onScroll}>
          {vehicles.map((vehicle) => (
            <Link to="/models/$modelId" params={{ modelId: vehicle.id }} className="rk-product" key={vehicle.id}>
              <span className="rk-product__media">
                <img src={vehicle.cutout} alt="" loading="lazy" />
              </span>
              <span className="rk-product__meta">{vehicle.segment}</span>
              <span className="rk-product__name">{vehicle.name}</span>
              <span className="rk-product__foot">
                <span>
                  On-road from <strong>{rupee.format(onRoadBreakdown(vehicle.id, vehicle.category === "Electric").total)}</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
      <div className="rk-container rk-carousel__controls">
        <Link to="/motorcycles" className="rk-btn rk-btn--outline rk-btn--lg">
          Explore all models
        </Link>
        <div className="rk-carousel__nav">
          <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" disabled={progress <= 0.01}>
            <ArrowLeft />
          </button>
          <span className="rk-carousel__progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${0.2 + progress * 0.8})` }} />
          </span>
          <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" disabled={progress >= 0.99}>
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

function DealerSection() {
  const phone = siteInfo.phone || "Phone number to be added";
  const address = siteInfo.address || "Showroom address to be added";
  return (
    <section className="rk-section rk-section--soft">
      <div className="rk-container rk-dealer">
        <div className="rk-dealer__copy reveal">
          <p className="rk-label">Visit us</p>
          <h2 className="rk-title">Your Hero dealership, close to home.</h2>
          <p className="rk-dealer__text">
            {siteInfo.name} is an authorized Hero MotoCorp dealer. Walk in to see the range, take a test ride, service your
            vehicle with genuine Hero parts, or talk to us about exchange and finance.
          </p>
          <ul className="rk-dealer__list">
            <li><MapPin aria-hidden="true" />{address}</li>
            <li><Phone aria-hidden="true" />{phone}</li>
            <li><Mail aria-hidden="true" />{siteInfo.email}</li>
          </ul>
          <div className="rk-dealer__actions">
            <Link to="/contact" className="rk-btn rk-btn--solid">
              Get directions
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link to="/about" className="rk-btn rk-btn--outline">
              About us
            </Link>
          </div>
        </div>
        <div className="rk-dealer__card reveal">
          <div className="rk-dealer__brand">
            <RakshithaLogo tone="color" />
            <span>Motors</span>
          </div>
          <div className="rk-dealer__sep">
            <span>Authorized dealer of</span>
          </div>
          <div className="rk-dealer__hero">
            <HeroLogo />
          </div>
          <ul className="rk-dealer__chips">
            <li>Sales</li>
            <li>Service</li>
            <li>Genuine parts</li>
            <li>Exchange</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <HeroSlider />
      <HelpBar />
      <TodayStrip />
      <CategoryTiles />
      <FindYourRide />
      <PriceTeaser />
      <DeliveryWall />
      <Benefits />
      <ModelCarousel />
      <TeamSection />
      <ReviewsSection />
      <DealerSection />
    </>
  );
}
