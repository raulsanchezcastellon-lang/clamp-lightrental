import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("calpe", "es");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.calpe,
});

export default function LightingRentalCalpeEs() {
  return <LandingView content={page.content} lang="es" />;
}
