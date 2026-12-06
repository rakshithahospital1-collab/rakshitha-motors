import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { VehicleCard } from "@/components/vehicle-card";
import { categoryInfo, pageCopy, vehicles, type VehicleCategory } from "@/data/site";

export function VehicleCatalog({ category }: { category: VehicleCategory }) {
  const info = categoryInfo[category];
  const models = vehicles.filter((vehicle) => vehicle.category === category);

  return (
    <>
      <section className="rk-banner">
        <img className="rk-banner__image" src={info.image} alt="" />
        <span className="rk-banner__shade" aria-hidden="true" />
        <div className="rk-banner__content rk-container">
          <p className="rk-label">{pageCopy.catalog.eyebrow} / {category === "Electric" ? "Vida" : category}</p>
          <h1>{info.title}</h1>
          <p>{info.intro}</p>
          <Link to="/exchange" className="rk-btn rk-btn--ghost">
            {pageCopy.catalog.exchangeLink}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className="rk-section rk-container">
        <div className="rk-head">
          <div>
            <p className="rk-label">{models.length} {models.length === 1 ? "model" : "models"} in the range</p>
            <h2 className="rk-title">{pageCopy.catalog.lineupTitle}</h2>
          </div>
          <Link to="/contact" className="rk-btn rk-btn--outline">
            {pageCopy.catalog.contactLink}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="rk-grid">
          {models.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
      </section>
    </>
  );
}