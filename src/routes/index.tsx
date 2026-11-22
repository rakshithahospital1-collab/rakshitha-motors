import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { SiteLayout } from "@/components/site-layout";
import { getPageMeta } from "@/data/site";

export const Route = createFileRoute("/")({
  head: () => ({ meta: getPageMeta("home") }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <HomePage />
    </SiteLayout>
  );
}
