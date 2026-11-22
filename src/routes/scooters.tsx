import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";
import { VehicleCatalog } from "@/components/vehicle-catalog";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/scooters")({
  head: () => ({ meta: getPageMeta("scooters") }),
  component: ScootersRoute,
});

function ScootersRoute() {
  return <SiteLayout><VehicleCatalog category="Scooters" /></SiteLayout>;
}