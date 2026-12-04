import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WhatsAppForm } from "@/components/whatsapp-form";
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
};

export function VehicleCard({ vehicle, compact = false }: { vehicle: Vehicle; compact?: boolean }) {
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
    <article className={`vehicle-card reveal${compact ? " vehicle-card--compact" : ""}`}>
      <Link to="/models/$modelId" params={{ modelId: vehicle.id }} className="vehicle-card__image-wrap" aria-label={`View ${vehicle.name}`}>
        <img
          className="vehicle-card__image"
          src={vehicle.image}
          alt={`Illustrative ${vehicle.category.toLowerCase()} vehicle`}
          loading="lazy"
        />
        <span className="vehicle-card__category">{vehicle.category}</span>
        {vehicle.badge ? <span className="vehicle-card__badge">{vehicle.badge}</span> : null}
      </Link>
      <div className="vehicle-card__body">
        <div>
          {vehicle.segment ? <p className="vehicle-card__segment">{vehicle.segment}</p> : null}
          <h3>
            <Link to="/models/$modelId" params={{ modelId: vehicle.id }}>{vehicle.name}</Link>
          </h3>
          <p>{vehicle.tagline}</p>
        </div>
        <div className="vehicle-card__actions">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/models/$modelId" params={{ modelId: vehicle.id }}>
              View details
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="outline" size="sm" onClick={() => openDialog("testRide")}>
            {pageCopy.catalog.testRide}
          </Button>
        </div>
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