import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: getPageMeta("contact") }),
  component: ContactRoute,
});

function ContactRoute() {
  return <SiteLayout><ContactPage /></SiteLayout>;
}