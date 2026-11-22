import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";
import { VehicleCatalog } from "@/components/vehicle-catalog";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/electric")({
  head: () => ({ meta: getPageMeta("electric") }),
  component: ElectricRoute,
});

function ElectricRoute() {
  return <SiteLayout><VehicleCatalog category="Electric" /></SiteLayout>;
}