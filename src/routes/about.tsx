import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: getPageMeta("about") }),
  component: AboutRoute,
});

function AboutRoute() {
  return <SiteLayout><AboutPage /></SiteLayout>;
}