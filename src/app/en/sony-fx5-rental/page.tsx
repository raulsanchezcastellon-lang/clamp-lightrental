import type { Metadata } from "next";
import Fx5LandingView, { generateFx5Metadata } from "@/components/Fx5LandingView";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return generateFx5Metadata("en");
}

export default function SonyFx5RentalEn() {
  return <Fx5LandingView lang="en" />;
}
