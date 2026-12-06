import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WhatsAppForm } from "@/components/whatsapp-form";
import { onRoadBreakdown, rupee, stockCount } from "@/data/dealer";
import { pageCopy, siteInfo, type VehicleCategory } from "@/data/site";

export type Vehicle = {
  id: string;
  name: string;
  category: VehicleCategory;
  tagline: string;
  image: string;
  highlights: string[];
  badge?: string;
  segment?: string;
  cutout?: string;
};

export function VehicleCard({ vehicle, compact = false }: { vehicle: Vehicle; compact?: boolean }) {
  const onRoad = onRoadBreakdown(vehicle.id, vehicle.category === "Electric").total;
  const stock = stockCount[vehicle.id] ?? 0;
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"details" | "testRide">("details");
  const [enquiryStatus, setEnquiryStatus] = useState("");

  function openDialog(nextMode: "details" | "testRide") {
    setMode(nextMode);
    setOpen(true);
  }

  function enquireOnWhatsApp() {
    const localNumber = siteInfo.whatsappNumber.replace(/\D/g, "");
    if (!localNumber) {
      setEnquiryStatus(pageCopy.form.whatsappPending);
      return;
    }
    const recipient = localNumber.startsWith("91") && localNumber.length === 12 ? localNumber : `91${localNumber}`;
    const message = `${siteInfo.name} vehicle enquiry\nModel: ${vehicle.name}`;
    window.open(`https://wa.me/${recipient}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setEnquiryStatus(pageCopy.form.whatsappOpened);
  }

  return (
    <article className={`rk-card reveal${compact ? " rk-card--compact" : ""}`}>
      <Link to="/models/$modelId" params={{ modelId: vehicle.id }} className="rk-card__media" aria-label={`View ${vehicle.name}`}>
        <img src={vehicle.cutout ?? vehicle.image} alt={`Illustrative ${vehicle.category.toLowerCase()} image`} loading="lazy" />
        {vehicle.badge ? <span className="rk-card__badge">{vehicle.badge}</span> : null}
        <span className={`rk-stock rk-card__stock${stock > 0 ? "" : " is-out"}`}>{stock > 0 ? "In stock" : "On order"}</span>
      </Link>
      <div className="rk-card__body">
        {vehicle.segment ? <p className="rk-card__meta">{vehicle.segment}</p> : null}
        <h3 className="rk-card__name">
          <Link to="/models/$modelId" params={{ modelId: vehicle.id }}>{vehicle.name}</Link>
        </h3>
        <p className="rk-card__text">{vehicle.tagline}</p>
        {onRoad > 0 ? (
          <p className="rk-card__price">
            On-road from <strong>{rupee.format(onRoad)}</strong>
          </p>
        ) : null}
      </div>
      <div className="rk-card__foot">
        <Link to="/models/$modelId" params={{ modelId: vehicle.id }} className="rk-card__link">
          Explore
          <ArrowUpRight aria-hidden="true" />
        </Link>
        <button type="button" className="rk-card__ride" onClick={() => openDialog("testRide")}>
          {pageCopy.catalog.testRide}
          <ArrowRight aria-hidden="true" />
        </button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="vehicle-dialog">
          {mode === "details" ? (
            <>
              <DialogHeader className="vehicle-dialog__header">
                <p className="eyebrow">{vehicle.category}</p>
                <DialogTitle>{vehicle.name}</DialogTitle>
                <DialogDescription>{vehicle.tagline}</DialogDescription>
              </DialogHeader>
              <div className="vehicle-dialog__highlights">
                <h3>{pageCopy.catalog.detailTitle}</h3>
                <ul>
                  {vehicle.highlights.map((highlight) => (
                    <li key={highlight}><Check aria-hidden="true" />{highlight}</li>
                  ))}
                </ul>
              </div>
              <Button variant="outline" onClick={enquireOnWhatsApp}>
                <MessageCircle aria-hidden="true" />
                {pageCopy.catalog.whatsappEnquiry}
              </Button>
              {enquiryStatus ? <p className="form-status" role="status">{enquiryStatus}</p> : null}
              <Button onClick={() => setMode("testRide")}>
                {pageCopy.catalog.testRide}
                <ArrowRight aria-hidden="true" />
              </Button>
            </>
          ) : (
            <>
              <DialogHeader className="vehicle-dialog__header">
                <p className="eyebrow">{vehicle.name}</p>
                <DialogTitle>{pageCopy.catalog.testRideTitle}</DialogTitle>
                <DialogDescription>{vehicle.tagline}</DialogDescription>
              </DialogHeader>
              <WhatsAppForm kind="testRide" initialValues={{ vehicle: vehicle.name }} compact />
            </>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
}