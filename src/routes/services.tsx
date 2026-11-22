import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: getPageMeta("services") }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return <SiteLayout><ServicesPage /></SiteLayout>;
}