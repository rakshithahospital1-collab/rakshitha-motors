import { createFileRoute } from "@tanstack/react-router";

import { PickupPage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/pickup-drop")({
  head: () => ({ meta: getPageMeta("pickup") }),
  component: PickupDropRoute,
});

function PickupDropRoute() {
  return <SiteLayout><PickupPage /></SiteLayout>;
}