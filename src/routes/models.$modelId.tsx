import { createFileRoute, notFound } from "@tanstack/react-router";

import { ModelPage } from "@/components/model-page";
import { SiteLayout } from "@/components/site-layout";
import { getModelMeta, getVehicle } from "@/data/site";

export const Route = createFileRoute("/models/$modelId")({
  loader: ({ params }) => {
    const vehicle = getVehicle(params.modelId);
    if (!vehicle) throw notFound();
    return { vehicle };
  },
  head: ({ loaderData }) => ({ meta: loaderData ? getModelMeta(loaderData.vehicle) : [] }),
  component: ModelRoute,
});

function ModelRoute() {
  const { vehicle } = Route.useLoaderData();
  return (
    <SiteLayout>
      <ModelPage key={vehicle.id} vehicle={vehicle} />
    </SiteLayout>
  );
}
