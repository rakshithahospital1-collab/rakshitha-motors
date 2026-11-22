import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";
import { VehicleCatalog } from "@/components/vehicle-catalog";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/mopeds")({
  head: () => ({ meta: getPageMeta("mopeds") }),
  component: MopedsRoute,
});

function MopedsRoute() {
  return <SiteLayout><VehicleCatalog category="Mopeds" /></SiteLayout>;
}