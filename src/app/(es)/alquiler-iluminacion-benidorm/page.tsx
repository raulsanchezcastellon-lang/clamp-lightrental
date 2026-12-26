import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("benidorm", "es");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.benidorm,
});

export default function LightingRentalBenidormEs() {
  return <LandingView content={page.content} lang="es" />;
}
