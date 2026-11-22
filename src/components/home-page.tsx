import { useState } from "react";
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

import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle-card";
import {
  categoryInfo,
  heroSlides,
  pageCopy,
  quickActions,
  testimonials,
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

  function changeSlide(direction: number) {
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  return (
    <>
      <section className="hero" aria-roledescription="carousel" aria-label="Rakshitha Motors highlights">
        <img className="hero__image" src={slide.image} alt={slide.alt} fetchPriority="high" />
        <div className="hero__overlay" />
        <div className="hero__content page-container">
          <p className="eyebrow">{slide.eyebrow}</p>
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
        <div className="hero__side-label" aria-hidden="true">TVS · RAKSHITHA MOTORS</div>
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
              <Link className="quick-action" key={action.label} to={action.to}>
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

      <section className="discover-section">
        <div className="page-container">
          <div className="section-heading">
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

      <section className="reasons-section page-container">
        <div className="section-heading section-heading--left">
          <p className="eyebrow">{pageCopy.home.whyEyebrow}</p>
          <h2>{pageCopy.home.whyTitle}</h2>
        </div>
        <div className="reasons-grid">
          {trustReasons.map((reason, index) => {
            const Icon = reasonIcons[index] ?? Wrench;
            return (
              <article className="reason-item" key={reason.title}>
                <Icon aria-hidden="true" />
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="exchange-band">
        <div className="exchange-band__inner page-container">
          <div className="exchange-band__mark"><Repeat2 aria-hidden="true" /></div>
          <div className="exchange-band__copy">
            <p className="eyebrow">{pageCopy.home.exchangeEyebrow}</p>
            <h2>{pageCopy.home.exchangeTitle}</h2>
            <p>{pageCopy.home.exchangeDescription}</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/exchange">{pageCopy.home.exchangeButton}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>

      <section className="stories-section page-container">
        <div className="section-heading">
          <p className="eyebrow">{pageCopy.home.reviewsEyebrow}</p>
          <h2>{pageCopy.home.reviewsTitle}</h2>
          <p>{pageCopy.home.reviewsNote}</p>
        </div>
        <div className="stories-grid">
          {testimonials.map((story, index) => (
            <figure className="story-card" key={`${story.author}-${index}`}>
              <span className="story-card__quote" aria-hidden="true">“</span>
              <blockquote>{story.quote}</blockquote>
              <figcaption>{story.author}</figcaption>
            </figure>
          ))}
        </div>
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