import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("javea", "es");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.javea,
});

export default function LightingRentalJaveaEs() {
  return <LandingView content={page.content} lang="es" />;
}
