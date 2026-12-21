import type { Metadata } from "next";
import Fx5LandingView, { generateFx5Metadata } from "@/components/Fx5LandingView";

// Se guarda en caché y se regenera cada 10 minutos (o al momento si se edita un producto en el admin).
export const revalidate = 600;

export async function generateMetadata(): Promise<Metadata> {
  return generateFx5Metadata("en");
}

export default function SonyFx5RentalEn() {
  return <Fx5LandingView lang="en" />;
}
