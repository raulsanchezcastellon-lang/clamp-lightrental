import LandingView from "@/components/LandingView";
import { createPageMetadata } from "@/lib/seo";
import { getLocationPage, LOCATION_PATHS } from "@/lib/locationPages";

const page = getLocationPage("altea", "en");

export const metadata = createPageMetadata({
  ...page.meta,
  path: LOCATION_PATHS.altea,
  lang: "en",
});

export default function LightingRentalAlteaEn() {
  return <LandingView content={page.content} lang="en" />;
}
