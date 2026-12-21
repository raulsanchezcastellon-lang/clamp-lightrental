import type { Metadata } from "next";
import ProductPageView, { generateProductMetadata } from "@/components/ProductPageView";

// Se guarda en caché y se regenera cada 10 minutos (o al momento si se edita un producto en el admin).
export const revalidate = 600;

// Ninguna ficha se genera al compilar: cada una se crea en su primera visita y queda en caché.
export async function generateStaticParams() {
  return [];
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateProductMetadata(slug, "en");
}

export default async function ProductPageEn({ params }: PageProps) {
  const { slug } = await params;
  return <ProductPageView slug={slug} lang="en" />;
}
