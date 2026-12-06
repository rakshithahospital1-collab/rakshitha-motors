import { createFileRoute } from "@tanstack/react-router";

import { LeadsDashboard } from "@/components/leads-dashboard";

export const Route = createFileRoute("/admin/leads")({
  head: () => ({
    meta: [{ title: "Leads | Rakshitha Motors" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: LeadsDashboard,
});
