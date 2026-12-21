import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("altea", "es");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.altea,
});

export default function LightingRentalAlteaEs() {
  return <LandingView content={page.content} lang="es" />;
}
