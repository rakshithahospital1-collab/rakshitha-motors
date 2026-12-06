import { createFileRoute } from "@tanstack/react-router";

import { OffersPage } from "@/components/content-pages";
import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/offers")({
  head: () => ({
    meta: [
      { title: "Offers | Rakshitha Motors — Authorized Hero Dealer" },
      { name: "description", content: "Current offers on new Hero motorcycles and scooters, finance and service at Rakshitha Motors." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <OffersPage />
    </SiteLayout>
  ),
});
