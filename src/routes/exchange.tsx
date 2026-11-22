import { createFileRoute } from "@tanstack/react-router";

import { ExchangePage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/exchange")({
  head: () => ({ meta: getPageMeta("exchange") }),
  component: ExchangeRoute,
});

function ExchangeRoute() {
  return <SiteLayout><ExchangePage /></SiteLayout>;
}