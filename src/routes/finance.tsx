import { createFileRoute } from "@tanstack/react-router";

import { FinancePage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/finance")({
  head: () => ({ meta: getPageMeta("finance") }),
  component: FinanceRoute,
});

function FinanceRoute() {
  return <SiteLayout><FinancePage /></SiteLayout>;
}
