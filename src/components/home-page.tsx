import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  CalendarDays,
  ChevronRight,
  Cog,
  MapPinned,
  Repeat2,
  ShieldCheck,
  Store,
  Wrench,
} from "lucide-react";

import { BrandStar, HeroLogo, RakshithaLogo } from "@/components/brand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle-card";
import {
  buyingSteps,
  categoryInfo,
  homeFaqs,
  siteInfo,
  heroHighlights,
  heroSlides,
  offerTicker,
  pageCopy,
  quickActions,
  trustReasons,
  vehicles,
  type VehicleCategory,
} from "@/data/site";

const actionIcons = { bike: Bike, wrench: Wrench, settings: Cog, repeat: Repeat2, map: MapPinned };
const reasonIcons = [Store, ShieldCheck, Wrench, MapPinned];

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>("Motorcycles");
  const slide = heroSlides[activeSlide] ?? heroSlides[0];
  const featuredVehicles = vehicles.filter((vehicle) => vehicle.category === activeCategory).slice(0, 3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activeSlide]);

  function changeSlide(direction: number) {
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  return (
    <>
      <section className="hero" aria-roledescription="carousel" aria-label="Rakshitha Motors highlights">
        <img key={slide.image} className="hero__image" src={slide.image} alt={slide.alt} fetchPriority="high" />
        <div className="hero__overlay" />
        <div className="hero__slash" aria-hidden="true" />
        <BrandStar className="hero__star" />
        <div className="hero__content page-container" key={activeSlide}>
          <p className="eyebrow hero__eyebrow">{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <p className="hero__description">{slide.description}</p>
          <div className="hero__actions">
            <Button asChild>
              <Link to={slide.primary.to}>{slide.primary.label}<ArrowRight aria-hidden="true" /></Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to={slide.secondary.to}>{slide.secondary.label}</Link>
            </Button>
          </div>
          <div className="hero__controls">
            <Button variant="outline" size="icon" aria-label={pageCopy.controls.previousSlide} onClick={() => changeSlide(-1)}>
              <ArrowLeft aria-hidden="true" />
            </Button>
            <div className="hero__dots" role="group" aria-label={pageCopy.home.slideControls}>
              {heroSlides.map((item, index) => (
                <Button
                  className={`hero__dot${activeSlide === index ? " hero__dot--active" : ""}`}
                  key={item.title}
                  variant="ghost"
                  size="icon"
                  aria-label={`${pageCopy.home.slideLabel} ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" aria-label={pageCopy.controls.nextSlide} onClick={() => changeSlide(1)}>
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="hero__side-label" aria-hidden="true">RAKSHITHA MOTORS · HERO</div>
      </section>

      <div className="offer-ticker" aria-label="Dealership highlights">
        <div className="offer-ticker__track">
          {[...offerTicker, ...offerTicker].map((item, index) => (
            <span className="offer-ticker__item" key={`${item}-${index}`} aria-hidden={index >= offerTicker.length ? "true" : undefined}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <section className="highlight-strip" aria-label="What we offer">
        <div className="highlight-strip__grid page-container">
          {heroHighlights.map((item) => (
            <div className="highlight-strip__item reveal" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="quick-actions page-container" aria-label={pageCopy.home.quickActionsTitle}>
        <div className="quick-actions__heading">
          <p className="eyebrow">{pageCopy.home.quickEyebrow}</p>
          <h2>{pageCopy.home.quickActionsTitle}</h2>
        </div>
        <div className="quick-actions__grid">
          {quickActions.map((action) => {
            const Icon = actionIcons[action.icon];
            return (
              <Link className="quick-action reveal" key={action.label} to={action.to}>
                <span className="quick-action__icon"><Icon aria-hidden="true" /></span>
                <span className="quick-action__copy">
                  <strong>{action.label}</strong>
                  <small>{action.detail}</small>
                </span>
                <ChevronRight className="quick-action__arrow" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>


      <section className="category-showcase page-container" aria-label="Shop by category">
        {(["Motorcycles", "Scooters", "Electric"] as VehicleCategory[]).map((category) => {
          const info = categoryInfo[category];
          const count = vehicles.filter((vehicle) => vehicle.category === category).length;
          return (
            <Link to={info.path} className={`category-tile category-tile--${category.toLowerCase()} reveal`} key={category}>
              <img src={info.image} alt="" loading="lazy" />
              <span className="category-tile__shade" aria-hidden="true" />
              <span className="category-tile__count">{count} {count === 1 ? "model" : "models"}</span>
              <span className="category-tile__title">{category === "Electric" ? "Vida Electric" : category}</span>
              <span className="category-tile__cta">Explore <ArrowRight aria-hidden="true" /></span>
            </Link>
          );
        })}
      </section>

      <section className="discover-section">
        <div className="page-container">
          <div className="section-heading reveal">
            <p className="eyebrow">{pageCopy.home.discoverEyebrow}</p>
            <h2>{pageCopy.home.discoverTitle}</h2>
            <p>{pageCopy.home.discoverDescription}</p>
          </div>
          <div className="category-tabs" role="tablist" aria-label={pageCopy.home.discoverTitle}>
            {pageCopy.home.categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="vehicle-grid vehicle-grid--featured" role="tabpanel">
            {featuredVehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} compact />)}
          </div>
          <div className="section-link-row">
            <Button variant="link" asChild>
              <Link to={categoryInfo[activeCategory].path}>
                {pageCopy.home.viewAll}<ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>


      <section className="partnership">
        <BrandStar className="partnership__star" />
        <div className="partnership__inner page-container">
          <div className="partnership__logos reveal" aria-label={`${siteInfo.name} and Hero MotoCorp`}>
            <div className="partnership__logo partnership__logo--dealer">
              <RakshithaLogo tone="color" />
              <small>Motors</small>
            </div>
            <span className="partnership__x" aria-hidden="true">×</span>
            <div className="partnership__logo partnership__logo--hero">
              <HeroLogo />
              <small>Authorized dealer</small>
            </div>
          </div>
          <div className="partnership__copy reveal">
            <p className="eyebrow">Rakshitha × Hero MotoCorp</p>
            <h2>The power of Hero. The care of {siteInfo.name}.</h2>
            <p>
              {siteInfo.name} is an authorized Hero MotoCorp dealership. That means the full Hero range, genuine Hero parts and
              Hero-trained technicians, with the personal service of a team that knows your neighbourhood.
            </p>
            <div className="partnership__points">
              <span>Genuine Hero vehicles</span>
              <span>Hero-standard service</span>
              <span>Genuine parts &amp; accessories</span>
            </div>
          </div>
        </div>
      </section>

      <section className="reasons-section page-container">
        <div className="section-heading section-heading--left">
          <p className="eyebrow">{pageCopy.home.whyEyebrow}</p>
          <h2>{pageCopy.home.whyTitle}</h2>
        </div>
        <div className="reasons-grid">
          {trustReasons.map((reason, index) => {
            const Icon = reasonIcons[index] ?? Wrench;
            return (
              <article className="reason-item reveal" key={reason.title}>
                <Icon aria-hidden="true" />
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            );
          })}
        </div>
      </section>


      <section className="journey-section">
        <div className="page-container">
          <div className="section-heading reveal">
            <p className="eyebrow">Buying made simple</p>
            <h2>From showroom to street in 4 steps.</h2>
          </div>
          <ol className="journey">
            {buyingSteps.map((step, index) => (
              <li className="journey__step reveal" key={step.title}>
                <span className="journey__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="journey__cta reveal">
            <Button asChild size="lg"><Link to="/finance">Check your EMI <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/exchange">Get exchange value</Link></Button>
          </div>
        </div>
      </section>

      <section className="exchange-band">
        <div className="exchange-band__inner page-container">
          <div className="exchange-band__mark"><Repeat2 aria-hidden="true" /></div>
          <div className="exchange-band__copy reveal">
            <p className="eyebrow">{pageCopy.home.exchangeEyebrow}</p>
            <h2>{pageCopy.home.exchangeTitle}</h2>
            <p>{pageCopy.home.exchangeDescription}</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/exchange">{pageCopy.home.exchangeButton}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      {/* Customer stories section hidden until real reviews are added to `testimonials` in src/data/site.ts */}


      <section className="faq-section page-container">
        <div className="section-heading reveal">
          <p className="eyebrow">Good to know</p>
          <h2>Questions riders ask us.</h2>
        </div>
        <Accordion type="single" collapsible className="faq-list reveal">
          {homeFaqs.map((item, index) => (
            <AccordionItem value={`faq-${index}`} key={item.q} className="faq-item">
              <AccordionTrigger className="faq-item__q">{item.q}</AccordionTrigger>
              <AccordionContent className="faq-item__a">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="closing-band">
        <div className="closing-band__inner page-container">
          <div className="closing-band__icon"><CalendarDays aria-hidden="true" /></div>
          <h2>{pageCopy.home.closingTitle}</h2>
          <Button variant="secondary" asChild>
            <Link to="/contact">{pageCopy.home.closingButton}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
}