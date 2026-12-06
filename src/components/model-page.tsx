import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronRight, Gauge, IndianRupee, MessageCircle, Tag, Zap } from "lucide-react";

import { QuickLeadForm } from "@/components/dealer-sections";
import { EmiCalculator } from "@/components/emi-calculator";
import { coloursFor, onRoadBreakdown, rupee, stockCount } from "@/data/dealer";
import { track } from "@/lib/leads";
import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle-card";
import { WhatsAppForm } from "@/components/whatsapp-form";
import { categoryInfo, siteInfo, vehicles, type VehicleRecord } from "@/data/site";

function whatsappLink(model: string) {
  const digits = siteInfo.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const recipient = digits.startsWith("91") && digits.length === 12 ? digits : `91${digits}`;
  return `https://wa.me/${recipient}?text=${encodeURIComponent(`Hi ${siteInfo.name}, I'd like the on-road price for the Hero ${model}.`)}`;
}

export function ModelPage({ vehicle }: { vehicle: VehicleRecord }) {
  const category = categoryInfo[vehicle.category];
  const related = vehicles.filter((item) => item.category === vehicle.category && item.id !== vehicle.id).slice(0, 3);
  const wa = whatsappLink(vehicle.name);
  const categoryLabel = vehicle.category === "Electric" ? "Vida Electric" : vehicle.category;
  const colours = coloursFor(vehicle.category);
  const [colour, setColour] = useState(colours.find((c) => c.inStock)?.name ?? colours[0]?.name ?? "");
  const [withAccessories, setWithAccessories] = useState(true);
  const price = useMemo(
    () => onRoadBreakdown(vehicle.id, vehicle.category === "Electric", withAccessories),
    [vehicle.id, vehicle.category, withAccessories],
  );
  const stock = stockCount[vehicle.id] ?? 0;
  const selected = colours.find((c) => c.name === colour);

  useEffect(() => {
    track("view_model", { model: vehicle.name, category: vehicle.category });
  }, [vehicle.name, vehicle.category]);

  return (
    <>
      <section className="model-hero">
        <div className="model-hero__bg-word" aria-hidden="true">{vehicle.name.split(" ")[0]}</div>
        <div className="model-hero__inner page-container">
          <div className="model-hero__copy">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight aria-hidden="true" />
              <Link to={category.path}>{categoryLabel}</Link>
              <ChevronRight aria-hidden="true" />
              <span>{vehicle.name}</span>
            </nav>
            <p className="eyebrow">Hero · {vehicle.segment}</p>
            <h1>{vehicle.name}</h1>
            <p className="model-hero__tagline">{vehicle.tagline}</p>
            <div className="rk-colours">
              <p className="rk-colours__label">
                Colour: <strong>{colour}</strong>
                <span className={`rk-stock${selected?.inStock ? "" : " is-out"}`}>{selected?.inStock ? "In stock" : "On order · 7–10 days"}</span>
              </p>
              <div className="rk-colours__list" role="radiogroup" aria-label="Choose colour">
                {colours.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={colour === c.name}
                    aria-label={`${c.name}${c.inStock ? ", in stock" : ", on order"}`}
                    className={`rk-swatch${colour === c.name ? " is-active" : ""}${c.inStock ? "" : " is-out"}`}
                    style={{ "--swatch": c.hex } as React.CSSProperties}
                    onClick={() => setColour(c.name)}
                  />
                ))}
              </div>
            </div>
            <div className="model-hero__actions">
              <Button asChild size="lg">
                <a href="#test-ride">Book test ride <ArrowRight aria-hidden="true" /></a>
              </Button>
              {wa ? (
                <Button asChild size="lg" variant="outline">
                  <a href={wa} target="_blank" rel="noreferrer"><MessageCircle aria-hidden="true" /> Get on-road price</a>
                </Button>
              ) : (
                <Button asChild size="lg" variant="outline">
                  <Link to="/contact"><MessageCircle aria-hidden="true" /> Get on-road price</Link>
                </Button>
              )}
            </div>
          </div>
          <div className="model-hero__visual">
            {vehicle.badge ? <span className="model-hero__badge">{vehicle.badge}</span> : null}
            <img src={vehicle.cutout} alt={`Illustrative ${vehicle.category.toLowerCase()} image`} />
          </div>
        </div>
        <div className="spec-strip page-container">
          <div className="spec-strip__item"><Tag aria-hidden="true" /><span>Segment</span><strong>{vehicle.segment}</strong></div>
          <div className="spec-strip__item">{vehicle.category === "Electric" ? <Zap aria-hidden="true" /> : <Gauge aria-hidden="true" />}<span>Engine</span><strong>{vehicle.engine}</strong></div>
          <div className="spec-strip__item"><IndianRupee aria-hidden="true" /><span>On-road from (est.)</span><strong>{rupee.format(price.total)}</strong></div>
          <div className="spec-strip__item"><Check aria-hidden="true" /><span>Availability</span><strong>{stock > 0 ? `${stock} in showroom` : "On order"}</strong></div>
        </div>
      </section>

      <section className="model-features page-container">
        <div className="section-heading reveal">
          <p className="eyebrow">Why riders choose it</p>
          <h2>Built for the way you ride.</h2>
        </div>
        <div className="model-features__grid">
          {vehicle.features.map((feature, index) => (
            <article className="model-feature reveal" key={feature}>
              <span className="model-feature__num">{String(index + 1).padStart(2, "0")}</span>
              <h3>{feature}</h3>
            </article>
          ))}
        </div>
        <p className="model-features__note">
          Specifications are indicative. Variants, colours and exact specifications are confirmed by our team at the showroom.
        </p>
      </section>

      <section className="rk-section rk-onroad" id="price">
        <div className="rk-container rk-onroad__grid">
          <div className="reveal">
            <p className="rk-label">On-road price</p>
            <h2 className="rk-title">What the {vehicle.name} costs on the road.</h2>
            <p className="rk-price__text">
              An estimate for registration in our city. Our team confirms the exact price, today's offers and your
              exchange value on a quick call.
            </p>
            <label className="rk-toggle">
              <input type="checkbox" checked={withAccessories} onChange={(e) => setWithAccessories(e.target.checked)} />
              <span>Include essential accessories pack</span>
            </label>
          </div>
          <div className="rk-price__card reveal">
            <dl className="rk-price__rows">
              <div><dt>Ex-showroom</dt><dd>{rupee.format(price.price)}</dd></div>
              <div><dt>Registration (RTO)</dt><dd>{rupee.format(price.rto)}</dd></div>
              <div><dt>Insurance (1 + 5 years)</dt><dd>{rupee.format(price.insurance)}</dd></div>
              <div><dt>Handling</dt><dd>{rupee.format(price.handling)}</dd></div>
              {withAccessories ? <div><dt>Accessories pack</dt><dd>{rupee.format(price.accessories)}</dd></div> : null}
            </dl>
            <div className="rk-price__total">
              <span>Estimated on-road</span>
              <strong>{rupee.format(price.total)}</strong>
            </div>
            <QuickLeadForm kind="price" model={vehicle.name} cta="Get exact price" note="Includes today's offers and your exchange value." />
          </div>
        </div>
      </section>

      <section className="model-emi">
        <div className="page-container">
          <div className="section-heading reveal">
            <p className="eyebrow">Plan your purchase</p>
            <h2>Make the {vehicle.name} yours.</h2>
          </div>
          <EmiCalculator key={price.total} defaultPrice={Math.min(400000, Math.max(50000, Math.round(price.total / 1000) * 1000))} title={`EMI for the ${vehicle.name}`} />
        </div>
      </section>

      <section className="model-testride page-container" id="test-ride">
        <div className="model-testride__copy reveal">
          <p className="eyebrow">Feel it on the road</p>
          <h2>Book your {vehicle.name} test ride.</h2>
          <p>Share your name and number. Our team will confirm a slot that suits you.</p>
          <ul>
            <li><Check aria-hidden="true" /> No obligation to buy</li>
            <li><Check aria-hidden="true" /> Exchange value for your old vehicle</li>
            <li><Check aria-hidden="true" /> Finance options explained</li>
          </ul>
        </div>
        <div className="form-panel reveal">
          <WhatsAppForm kind="testRide" initialValues={{ vehicle: vehicle.name }} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="model-related">
          <div className="page-container">
            <div className="section-heading section-heading--row reveal">
              <div>
                <p className="eyebrow">More from Hero</p>
                <h2>You may also like</h2>
              </div>
              <Button asChild variant="link">
                <Link to={category.path}>View all {categoryLabel.toLowerCase()} <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="rk-grid">
              {related.map((item) => (
                <VehicleCard key={item.id} vehicle={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
