import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("benidorm", "en");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.benidorm,
  lang: "en",
});

export default function LightingRentalBenidormEn() {
  return <LandingView content={page.content} lang="en" />;
}
