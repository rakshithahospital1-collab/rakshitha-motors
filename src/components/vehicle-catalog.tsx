import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { VehicleCard } from "@/components/vehicle-card";
import { categoryInfo, pageCopy, vehicles, type VehicleCategory } from "@/data/site";

export function VehicleCatalog({ category }: { category: VehicleCategory }) {
  const info = categoryInfo[category];
  const models = vehicles.filter((vehicle) => vehicle.category === category);

  return (
    <>
      <section className="catalog-intro">
        <div className="catalog-intro__content page-container">
          <div className="catalog-intro__copy">
            <p className="eyebrow">{pageCopy.catalog.eyebrow} / {category}</p>
            <h1>{info.title}</h1>
            <p>{info.intro}</p>
            <Button asChild>
              <Link to="/exchange">{pageCopy.catalog.exchangeLink}<ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="catalog-intro__image-wrap">
            <img src={info.image} alt={`Illustrative Hero ${category.toLowerCase()} vehicle`} />
          </div>
        </div>
      </section>
      <section className="catalog-section page-container">
        <div className="section-heading section-heading--row">
          <div>
            <p className="eyebrow">{models.length} {category.toLowerCase()} in the range</p>
            <h2>{pageCopy.catalog.lineupTitle}</h2>
          </div>
          <Button asChild variant="outline">
            <Link to="/contact">{pageCopy.catalog.contactLink}<ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <div className="vehicle-grid">
          {models.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
        </div>
      </section>
    </>
  );
}