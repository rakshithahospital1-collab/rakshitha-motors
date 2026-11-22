import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";
import { VehicleCatalog } from "@/components/vehicle-catalog";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/motorcycles")({
  head: () => ({ meta: getPageMeta("motorcycles") }),
  component: MotorcyclesRoute,
});

function MotorcyclesRoute() {
  return <SiteLayout><VehicleCatalog category="Motorcycles" /></SiteLayout>;
}