import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, Camera, Check, FileText, Clock3, MapPin, Phone, ShieldCheck, Sparkles, Store, Users, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OffersGrid, QuickLeadForm, ServicePriceList, ServiceSlotBooking } from "@/components/dealer-sections";
import { EmiCalculator } from "@/components/emi-calculator";
import { WhatsAppForm } from "@/components/whatsapp-form";
import {
  categoryInfo,
  financeInfo,
  galleryPlaceholders,
  pageCopy,
  pickupSteps,
  serviceDetails,
  siteInfo,
} from "@/data/site";

const serviceIcons = { calendar: CalendarDays, wrench: Wrench, settings: ShieldCheck, shield: ShieldCheck, sparkles: Sparkles };
const galleryIcons = [Store, Users, Wrench];

function PageIntro({ eyebrow, title, description, className = "" }: { eyebrow: string; title: string; description: string; className?: string }) {
  return (
    <section className={`page-intro ${className}`}>
      <div className="page-container page-intro__content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow={pageCopy.services.eyebrow} title={pageCopy.services.title} description={pageCopy.services.intro} />
      <section className="service-section page-container">
        <div className="section-heading section-heading--left">
          <p className="eyebrow">{pageCopy.services.eyebrow}</p>
          <h2>{pageCopy.services.servicesTitle}</h2>
        </div>
        <div className="service-grid">
          {serviceDetails.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article className="service-item" key={service.title}>
                <span className="service-item__icon"><Icon aria-hidden="true" /></span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#service-booking" className="text-link">{pageCopy.services.bookingLink}<ArrowRight aria-hidden="true" /></a>
              </article>
            );
          })}
        </div>
      </section>
      <section className="form-band" id="service-booking">
        <div className="page-container form-band__layout">
          <div className="form-band__copy">
            <p className="eyebrow">{pageCopy.services.formEyebrow}</p>
            <h2>Book a service slot</h2>
            <p>Pick a day and time that suits you. We confirm on WhatsApp and remind you a day before.</p>
            <ServicePriceList />
          </div>
          <div className="form-panel"><ServiceSlotBooking /></div>
        </div>
      </section>
    </>
  );
}

export function PickupPage() {
  return (
    <>
      <PageIntro eyebrow={pageCopy.pickup.eyebrow} title={pageCopy.pickup.title} description={pageCopy.pickup.intro} />
      <section className="steps-section page-container">
        <div className="section-heading section-heading--left">
          <p className="eyebrow">{pageCopy.pickup.eyebrow}</p>
          <h2>{pageCopy.pickup.stepsTitle}</h2>
        </div>
        <div className="steps-grid">
          {pickupSteps.map((step) => (
            <article className="step-item" key={step.number}>
              <span className="step-item__number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="coverage-band">
        <div className="page-container coverage-band__inner">
          <div className="coverage-band__icon"><MapPin aria-hidden="true" /></div>
          <div>
            <h2>{pageCopy.pickup.coverageTitle}</h2>
            <p>{pageCopy.pickup.coverageDescription}</p>
          </div>
        </div>
      </section>
      <section className="form-band" id="pickup-request">
        <div className="page-container form-band__layout">
          <div className="form-band__copy">
            <p className="eyebrow">{pageCopy.pickup.eyebrow}</p>
            <h2>{pageCopy.pickup.formTitle}</h2>
            <p>{pageCopy.pickup.formDescription}</p>
            <div className="form-trust-note"><Clock3 aria-hidden="true" /><span>{pageCopy.pickup.availabilityNote}</span></div>
          </div>
          <div className="form-panel"><WhatsAppForm kind="pickup" /></div>
        </div>
      </section>
    </>
  );
}

export function ExchangePage() {
  return (
    <>
      <PageIntro eyebrow={pageCopy.exchange.eyebrow} title={pageCopy.exchange.title} description={pageCopy.exchange.intro} className="page-intro--exchange" />
      <section className="exchange-detail page-container">
        <div className="exchange-detail__copy">
          <p className="eyebrow">{pageCopy.exchange.eyebrow}</p>
          <h2>{pageCopy.exchange.pointsTitle}</h2>
          <ul className="check-list">
            {pageCopy.exchange.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}
          </ul>
          <Button variant="outline" asChild>
            <Link to="/motorcycles">Explore Hero motorcycles<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <div className="exchange-detail__image">
          <img src={categoryInfo.Motorcycles.image} alt="Illustrative black and red motorcycle" loading="lazy" />
        </div>
      </section>
      <section className="form-band" id="exchange-enquiry">
        <div className="page-container form-band__layout">
          <div className="form-band__copy">
            <p className="eyebrow">{pageCopy.exchange.eyebrow}</p>
            <h2>{pageCopy.exchange.formTitle}</h2>
            <p>{pageCopy.exchange.formDescription}</p>
          </div>
          <div className="form-panel"><WhatsAppForm kind="exchange" /></div>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageIntro eyebrow={pageCopy.about.eyebrow} title={pageCopy.about.title} description={pageCopy.about.intro} className="page-intro--about" />
      <section className="about-values page-container">
        <div className="about-values__lead">
          <p className="eyebrow">{siteInfo.name}</p>
          <h2>{pageCopy.about.valuesTitle}</h2>
        </div>
        <div className="about-values__items">
          {pageCopy.about.values.map((value) => (
            <article className="about-value" key={value.title}>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="gallery-section page-container">
        <div className="section-heading section-heading--left">
          <p className="eyebrow">{pageCopy.about.galleryEyebrow}</p>
          <h2>{pageCopy.about.galleryTitle}</h2>
          <p>{pageCopy.about.galleryNote}</p>
        </div>
        <div className="gallery-grid">
          {galleryPlaceholders.map((item, index) => {
            const Icon = galleryIcons[index] ?? Camera;
            return (
              <div className="gallery-placeholder" key={item.title}>
                <Icon aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const address = siteInfo.address || pageCopy.contact.addressPending;
  const city = siteInfo.city || pageCopy.contact.cityPending;
  const mapQuery = siteInfo.address || siteInfo.name;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <>
      <PageIntro eyebrow={pageCopy.contact.eyebrow} title={pageCopy.contact.title} description={pageCopy.contact.intro} />
      <section className="contact-section page-container">
        <div className="contact-details">
          <p className="eyebrow">{pageCopy.contact.contactTitle}</p>
          <h2>{pageCopy.contact.locationTitle}</h2>
          <div className="rk-contact-actions">
            <a className="rk-btn rk-btn--solid" href={(siteInfo.phone as string) ? `tel:${(siteInfo.phone as string).replace(/[^\d+]/g, "")}` : "#contact-form"}><Phone aria-hidden="true" /> Call showroom</a>
            <a className="rk-btn rk-btn--outline" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Get directions</a>
          </div>
          <div className="contact-detail-list">
            <div className="contact-detail"><MapPin aria-hidden="true" /><div><strong>{pageCopy.contact.addressLabel}</strong><span>{address}</span><span>{city}</span></div></div>
            <div className="contact-detail"><Phone aria-hidden="true" /><div><strong>{pageCopy.contact.phoneLabel}</strong><span>{siteInfo.phone || pageCopy.contact.phonePending}</span></div></div>
            <div className="contact-detail"><Clock3 aria-hidden="true" /><div><strong>{pageCopy.contact.hoursLabel}</strong><span>{siteInfo.hours || pageCopy.contact.hoursPending}</span></div></div>
            <div className="contact-detail"><CalendarDays aria-hidden="true" /><div><strong>{pageCopy.contact.emailLabel}</strong><a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></div></div>
          </div>
          <div className="map-panel">
            <iframe title={pageCopy.contact.mapTitle} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <p>{pageCopy.contact.mapNote}</p>
          </div>
        </div>
        <div className="contact-form-column" id="contact-form">
          <div className="contact-form-heading">
            <p className="eyebrow">{pageCopy.contact.messageTitle}</p>
            <h2>{pageCopy.contact.formTitle}</h2>
            <p>{pageCopy.contact.messageDescription}</p>
          </div>
          <div className="form-panel"><WhatsAppForm kind="contact" /></div>
        </div>
      </section>
    </>
  );
}

export function FinancePage() {
  return (
    <>
      <PageIntro
        eyebrow="Two-wheeler finance"
        title="Ride now. Pay in easy EMIs."
        description="Plan your new Hero with our EMI calculator, check the documents you need, and let our team help with the rest."
      />
      <section className="finance-calc page-container">
        <div className="section-heading reveal">
          <p className="eyebrow">EMI calculator</p>
          <h2>See what fits your budget.</h2>
        </div>
        <EmiCalculator />
      </section>
      <section className="finance-steps">
        <div className="page-container">
          <div className="section-heading reveal">
            <p className="eyebrow">How it works</p>
            <h2>Four steps to your new Hero.</h2>
          </div>
          <ol className="journey">
            {financeInfo.steps.map((step, index) => (
              <li className="journey__step reveal" key={step.title}>
                <span className="journey__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="form-band" id="finance-enquiry">
        <div className="page-container form-band__layout">
          <div className="form-band__copy">
            <p className="eyebrow">Documents you’ll need</p>
            <h2>Keep these handy.</h2>
            <ul className="doc-list">
              {financeInfo.documents.map((doc) => (
                <li key={doc}><FileText aria-hidden="true" />{doc}</li>
              ))}
            </ul>
            <div className="form-trust-note"><ShieldCheck aria-hidden="true" /><span>Exact documents depend on the lender. Our team will confirm what you need.</span></div>
          </div>
          <div className="form-panel"><WhatsAppForm kind="finance" /></div>
        </div>
      </section>
    </>
  );
}


export function OffersPage() {
  return (
    <>
      <PageIntro
        eyebrow="Offers"
        title="This month at Rakshitha Motors."
        description="Current offers on new Hero vehicles, finance and service. Ask our team how to combine them with your exchange."
      />
      <section className="rk-section rk-container">
        <OffersGrid />
        <div className="rk-offers__cta reveal">
          <div>
            <p className="rk-label">Not sure which offer fits?</p>
            <h2 className="rk-title">Get a call back with your best deal.</h2>
          </div>
          <QuickLeadForm kind="contact" cta="Call me back" note="Offers are subject to stock and lender approval." />
        </div>
      </section>
    </>
  );
}
