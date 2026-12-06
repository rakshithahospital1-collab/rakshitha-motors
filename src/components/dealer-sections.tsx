import { useMemo, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BadgePercent, Bike, Camera, CheckCircle2, MessageSquareQuote, Star, Truck, Wrench } from "lucide-react";

import {
  DEMO_MODE,
  exShowroom,
  offers,
  onRoadBreakdown,
  rupee,
  servicePrices,
  serviceSlots,
  stockCount,
  team,
  todayAtRakshitha,
} from "@/data/dealer";
import { vehicles } from "@/data/site";
import { submitLead, track, type LeadKind } from "@/lib/leads";

/* ---------- Demo tag ---------- */
export function DemoTag() {
  if (!DEMO_MODE) return null;
  return (
    <div className="rk-demo-tag" role="note">
      <strong>Demo data</strong> Prices, stock, offers and numbers are samples
    </div>
  );
}

/* ---------- Quick lead form (name + mobile) ---------- */
export function QuickLeadForm({
  kind,
  model,
  cta,
  note,
  dark = false,
}: {
  kind: LeadKind;
  model?: string;
  cta: string;
  note?: string;
  dark?: boolean;
}) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const digits = mobile.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setError("Please enter a valid 10-digit mobile number.");
    setError("");
    setBusy(true);
    submitLead({ kind, name: name.trim(), mobile: digits, model })
      .then((lead) => setDone(lead.id))
      .catch(() => setError("Could not send. Please call us instead."))
      .finally(() => setBusy(false));
  }

  if (done) {
    return (
      <p className={`rk-quick__done${dark ? " is-dark" : ""}`} role="status">
        <CheckCircle2 aria-hidden="true" /> Thanks! We'll call you shortly. Ref {done}
      </p>
    );
  }

  return (
    <form className={`rk-quick${dark ? " rk-quick--dark" : ""}`} onSubmit={onSubmit} noValidate>
      <div className="rk-quick__row">
        <label className="sr-only" htmlFor={`q-${kind}-name`}>Your name</label>
        <input id={`q-${kind}-name`} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        <label className="sr-only" htmlFor={`q-${kind}-mobile`}>Mobile number</label>
        <input
          id={`q-${kind}-mobile`}
          placeholder="Mobile number"
          inputMode="numeric"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          autoComplete="tel-national"
        />
        <button type="submit" className="rk-btn rk-btn--solid" disabled={busy}>
          {busy ? "Sending…" : cta}
        </button>
      </div>
      {error ? <p className="rk-quick__error">{error}</p> : note ? <p className="rk-quick__note">{note}</p> : null}
    </form>
  );
}

/* ---------- Today at Rakshitha ---------- */
export function TodayStrip() {
  const items = [
    { icon: BadgePercent, label: "This month", value: todayAtRakshitha.offerTitle, to: "/offers" },
    { icon: Bike, label: "In stock now", value: `${todayAtRakshitha.inStockModels} models ready for delivery`, to: "/motorcycles" },
    { icon: Truck, label: "This week", value: `${todayAtRakshitha.deliveriesThisWeek} happy deliveries`, to: "/about" },
    { icon: Wrench, label: "Service today", value: `${todayAtRakshitha.serviceSlotsToday} slots open`, to: "/services" },
  ];
  return (
    <section className="rk-today" aria-label="Today at Rakshitha Motors">
      <div className="rk-container rk-today__inner">
        <p className="rk-today__title">
          <span className="rk-today__dot" aria-hidden="true" />
          Today at Rakshitha
        </p>
        <ul className="rk-today__list">
          {items.map((item) => (
            <li key={item.label}>
              <Link to={item.to}>
                <item.icon aria-hidden="true" />
                <span>
                  <small>{item.label}</small>
                  {item.value}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- On-road price teaser ---------- */
export function PriceTeaser() {
  const [modelId, setModelId] = useState("splendor-plus-xtec-2");
  const vehicle = vehicles.find((v) => v.id === modelId) ?? vehicles[0]!;
  const breakdown = useMemo(() => onRoadBreakdown(modelId, vehicle.category === "Electric"), [modelId, vehicle.category]);
  const emi = useMemo(() => {
    const principal = breakdown.total * 0.8;
    const r = 0.1 / 12;
    const n = 24;
    return Math.round((principal * r * (1 + r) ** n) / ((1 + r) ** n - 1));
  }, [breakdown.total]);

  return (
    <section className="rk-section rk-price">
      <div className="rk-container rk-price__grid">
        <div className="rk-price__copy reveal">
          <p className="rk-label">No surprises</p>
          <h2 className="rk-title">Know the on-road price before you visit.</h2>
          <p className="rk-price__text">
            Ex-showroom price, registration, insurance and handling — all in one number. Pick a model to see the estimate,
            then get the exact price from our team.
          </p>
          <label className="rk-price__label" htmlFor="price-model">Choose a model</label>
          <select
            id="price-model"
            className="rk-select"
            value={modelId}
            onChange={(e) => {
              setModelId(e.target.value);
              track("price_check", { model: e.target.value });
            }}
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div className="rk-price__card reveal">
          <div className="rk-price__head">
            <img src={vehicle.cutout} alt="" />
            <div>
              <p>{vehicle.segment}</p>
              <h3>{vehicle.name}</h3>
              <span className={`rk-stock${(stockCount[modelId] ?? 0) > 0 ? "" : " is-out"}`}>
                {(stockCount[modelId] ?? 0) > 0 ? "In stock" : "On order"}
              </span>
            </div>
          </div>
          <dl className="rk-price__rows">
            <div><dt>Ex-showroom</dt><dd>{rupee.format(breakdown.price)}</dd></div>
            <div><dt>Registration (RTO)</dt><dd>{rupee.format(breakdown.rto)}</dd></div>
            <div><dt>Insurance</dt><dd>{rupee.format(breakdown.insurance)}</dd></div>
            <div><dt>Handling &amp; accessories</dt><dd>{rupee.format(breakdown.handling + breakdown.accessories)}</dd></div>
          </dl>
          <div className="rk-price__total">
            <span>Estimated on-road</span>
            <strong>{rupee.format(breakdown.total)}</strong>
          </div>
          <p className="rk-price__emi">
            or EMI from <strong>{rupee.format(emi)}/month</strong> <small>(20% down, 24 months)</small>
          </p>
          <QuickLeadForm kind="price" model={vehicle.name} cta="Get exact price" note="We'll call you with today's best price." />
        </div>
      </div>
    </section>
  );
}

/* ---------- Team ---------- */
export function TeamSection() {
  return (
    <section className="rk-section">
      <div className="rk-container">
        <div className="rk-head">
          <div>
            <p className="rk-label">The people behind the showroom</p>
            <h2 className="rk-title">Meet your Rakshitha team</h2>
          </div>
          <Link to="/about" className="rk-btn rk-btn--outline">
            Our story
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="rk-team">
          {team.map((member, index) => (
            <article className="rk-team__card reveal" key={member.role}>
              <div className={`rk-team__photo rk-team__photo--${index % 4}`}>
                <span>{member.initials}</span>
                <small><Camera aria-hidden="true" /> Photo to be added</small>
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Delivery wall ---------- */
export function DeliveryWall() {
  const tiles = ["/images/category-motorcycles.webp", "/images/category-scooters.webp", "/images/rakshitha-hero.webp", "/images/category-electric.webp", "/images/category-scooters.webp"];
  return (
    <section className="rk-section rk-deliveries">
      <div className="rk-container">
        <div className="rk-head rk-head--dark">
          <div>
            <p className="rk-label">#RakshithaDeliveries</p>
            <h2 className="rk-title">Every key handed over is a story.</h2>
          </div>
          <p className="rk-deliveries__count">
            <strong>{todayAtRakshitha.deliveriesThisWeek}</strong> deliveries this week
          </p>
        </div>
        <div className="rk-wall">
          {tiles.map((src, index) => (
            <figure className={`rk-wall__tile rk-wall__tile--${index} reveal`} key={index}>
              <img src={src} alt="" loading="lazy" />
              <figcaption>
                <Camera aria-hidden="true" />
                Customer delivery photo
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="rk-deliveries__note">
          Real delivery photos (with customer permission) go here — the strongest trust signal for a dealership.
        </p>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */
export function ReviewsSection() {
  return (
    <section className="rk-section rk-section--soft">
      <div className="rk-container rk-reviews">
        <div className="rk-reviews__summary reveal">
          <p className="rk-label">What customers say</p>
          <h2 className="rk-title">Rated by riders on Google.</h2>
          <div className="rk-reviews__score">
            <strong>—</strong>
            <span className="rk-reviews__stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} />
              ))}
            </span>
            <small>Google rating appears here</small>
          </div>
          <a className="rk-btn rk-btn--outline" href="https://www.google.com/maps/search/?api=1&query=Rakshitha+Motors" target="_blank" rel="noreferrer">
            Read reviews on Google
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="rk-reviews__list">
          {[0, 1, 2].map((i) => (
            <div className="rk-review reveal" key={i}>
              <MessageSquareQuote aria-hidden="true" />
              <div className="rk-review__lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <p>Live Google review {i + 1}</p>
              <small>Pulled automatically from the Google Business Profile</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Offers grid (used on home teaser + offers page) ---------- */
export function OffersGrid({ limit }: { limit?: number }) {
  const list = typeof limit === "number" ? offers.slice(0, limit) : offers;
  return (
    <div className="rk-offers">
      {list.map((offer) => (
        <article className="rk-offer reveal" key={offer.title}>
          <span className="rk-offer__tag">{offer.tag}</span>
          <h3>{offer.title}</h3>
          <p>{offer.text}</p>
          <div className="rk-offer__foot">
            <small>Valid till {offer.validTill}</small>
            <Link to="/contact" className="rk-card__link">
              Claim offer <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export { exShowroom };

/* ---------- Service slot booking ---------- */

function nextDays(count: number) {
  const days: { key: string; day: string; date: string }[] = [];
  const now = new Date();
  for (let i = 0; days.length < count && i < count + 3; i += 1) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (d.getDay() === 0) continue; // closed Sundays (sample)
    days.push({
      key: d.toISOString().slice(0, 10),
      day: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-IN", { weekday: "short" }),
      date: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    });
  }
  return days;
}

export function ServiceSlotBooking() {
  const days = useMemo(() => nextDays(5), []);
  const [day, setDay] = useState(days[0]?.key ?? "");
  const [slot, setSlot] = useState<string>("");
  const [pickup, setPickup] = useState(false);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [model, setModel] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const takenToday = new Set(["10:30 AM", "2:30 PM"]); // sample: already booked

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const digits = mobile.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    if (!slot) return setError("Please pick a time slot.");
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^[6-9]\d{9}$/.test(digits)) return setError("Please enter a valid 10-digit mobile number.");
    setError("");
    submitLead({
      kind: "service",
      name: name.trim(),
      mobile: digits,
      model: model || undefined,
      details: { date: day, slot, pickup: pickup ? "yes" : "no" },
    })
      .then((lead) => setDone(`${lead.id}`))
      .catch(() => setError("Could not book. Please call us instead."));
  }

  if (done) {
    const dayLabel = days.find((d) => d.key === day);
    return (
      <div className="lead-success" role="status">
        <CheckCircle2 aria-hidden="true" className="lead-success__icon" />
        <h3>Slot requested: {dayLabel?.day} {dayLabel?.date}, {slot}</h3>
        <p>
          We'll confirm on WhatsApp shortly{pickup ? " and arrange pickup" : ""}. Reference: <strong>{done}</strong>
        </p>
      </div>
    );
  }

  return (
    <form className="rk-slots" onSubmit={onSubmit} noValidate>
      <p className="rk-slots__step">1. Choose a day</p>
      <div className="rk-slots__days">
        {days.map((d) => (
          <button key={d.key} type="button" className={day === d.key ? "is-active" : ""} onClick={() => { setDay(d.key); setSlot(""); }}>
            <strong>{d.day}</strong>
            <span>{d.date}</span>
          </button>
        ))}
      </div>
      <p className="rk-slots__step">2. Pick a time</p>
      <div className="rk-slots__times">
        {serviceSlots.map((t) => {
          const taken = day === days[0]?.key && takenToday.has(t);
          return (
            <button key={t} type="button" disabled={taken} className={slot === t ? "is-active" : ""} onClick={() => setSlot(t)}>
              {t}
            </button>
          );
        })}
      </div>
      <label className="rk-toggle">
        <input type="checkbox" checked={pickup} onChange={(e) => setPickup(e.target.checked)} />
        <span>Add pickup &amp; drop (₹150)</span>
      </label>
      <p className="rk-slots__step">3. Your details</p>
      <div className="rk-slots__fields">
        <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" autoComplete="name" />
        <input placeholder="Mobile number" inputMode="numeric" value={mobile} onChange={(e) => setMobile(e.target.value)} aria-label="Mobile number" autoComplete="tel-national" />
        <select className="rk-select" value={model} onChange={(e) => setModel(e.target.value)} aria-label="Your vehicle">
          <option value="">Your vehicle (optional)</option>
          {vehicles.map((v) => (
            <option key={v.id} value={v.name}>{v.name}</option>
          ))}
          <option value="Other Hero model">Other Hero model</option>
        </select>
      </div>
      {error ? <p className="rk-quick__error">{error}</p> : null}
      <button type="submit" className="rk-btn rk-btn--solid rk-slots__submit">
        Book {slot ? `${slot} slot` : "service slot"}
        <ArrowUpRight aria-hidden="true" />
      </button>
    </form>
  );
}

export function ServicePriceList() {
  return (
    <div className="rk-pricelist">
      <h3>Service price guide</h3>
      <table>
        <tbody>
          {servicePrices.map((row) => (
            <tr key={row.item}>
              <th scope="row">{row.item}</th>
              <td>{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Parts and labour beyond the standard service are quoted before any work starts.</p>
    </div>
  );
}
