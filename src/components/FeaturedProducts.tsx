"use client";

import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { categoryLabel } from "@/lib/i18n";
import type { PublicProduct } from "@/lib/products";

export default function FeaturedProducts({
  initialProducts = [],
}: {
  initialProducts?: PublicProduct[];
}) {
  const [products, setProducts] = useState<PublicProduct[]>(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const { t, href, language } = useLanguage();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(
          "/api/products?listingType=rental&featured=true&limit=8"
        );
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Unable to load featured products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  if (!loading && products.length === 0) {
    return null;
  }

  const getProductAltText = (product: PublicProduct) =>
    [product.brand, product.name, product.category, "featured lighting rental equipment"]
      .filter(Boolean)
      .join(" - ");

  return (
    <section className="bg-[#f7f7f4] px-4 py-8 text-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1580px]">
        {loading ? (
          <p className="text-sm font-medium text-black/45">{t("featured.loading")}</p>
        ) : (
          <div className="grid grid-cols-2 gap-px bg-black/12 md:grid-cols-4">
            {products.map((product) => (
              <article key={product.id} className="bg-white p-3 sm:p-4">
                <Link
                  href={href(product.slug ? `/producto/${product.slug}` : "/catalogo")}
                  className="flex aspect-square items-center justify-center"
                >
                  {product.image ? (
                    <ProductImage
                      src={product.image}
                      alt={getProductAltText(product)}
                      sizes="(min-width: 1024px) 340px, 50vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center border border-black/10 text-xs font-medium uppercase tracking-[0.08em] text-black/30">
                      {t("featured.noImage")}
                    </div>
                  )}
                </Link>
                <div className="mt-4 border-t border-black/10 pt-3">
                  {product.brand && (
                    <p className="mb-1 text-[0.7rem] font-black uppercase tracking-[0.12em] text-[#00000075]">
                      {product.brand}
                    </p>
                  )}
                  <Link href={href(product.slug ? `/producto/${product.slug}` : "/catalogo")}>
                    <h3 className="text-xs font-black leading-tight hover:underline sm:text-sm">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="mt-1 text-xs font-medium text-black/45">
                    {categoryLabel(product.category, language)}
                  </p>
                  <p className="mt-2 text-xs font-medium text-black/45">
                    {product.price ? `${product.price}€ ${t("price.day")}` : t("featured.priceOnRequest")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href={href("/catalogo")}
            className="rounded-full bg-black px-7 py-3 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#FFED00] hover:text-black"
          >
            {t("featured.catalog")}
          </Link>
        </div>
      </div>
    </section>
  );
}
