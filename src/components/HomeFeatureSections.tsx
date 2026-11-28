"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type GalleryImage = { src: string; alt: string };

/** Each tile cycles through its own images (new BTS first), so the gallery keeps changing. */
const SOCIAL_PROOF_TILES: { className: string; images: GalleryImage[] }[] = [
  {
    className: "lg:translate-y-8",
    images: [
      { src: "/social-proof/06.webp", alt: "Aputure STORM CS32 on a rolling stand with portable power on a street shoot" },
      { src: "/social-proof/01.webp", alt: "CLAMP lighting warehouse" },
    ],
  },
  {
    className: "lg:-translate-y-2",
    images: [
      { src: "/social-proof/07.webp", alt: "Aputure STORM CS32 with medium reflector on location" },
      { src: "/social-proof/02.jpg", alt: "Lighting equipment on set" },
    ],
  },
  {
    className: "lg:translate-y-12",
    images: [
      { src: "/social-proof/08.webp", alt: "Car rig with an Aputure STORM 80c and Light Dome on a car shoot" },
      { src: "/social-proof/03.webp", alt: "CLAMP lighting setup" },
    ],
  },
  {
    className: "lg:translate-y-2",
    images: [
      { src: "/social-proof/09.webp", alt: "Aputure STORM fixture bouncing into a diffusion frame on a rooftop" },
      { src: "/social-proof/04.jpg", alt: "Professional lighting cases and equipment" },
    ],
  },
  {
    className: "lg:-translate-y-6",
    images: [
      { src: "/social-proof/10.webp", alt: "Kitchen commercial shoot lit with CLAMP rental equipment" },
      { src: "/social-proof/05.webp", alt: "Lighting rental equipment in use" },
    ],
  },
];

const ROTATE_MS = 10000;

const pad = (value: number) => String(value).padStart(2, "0");

export default function HomeFeatureSections() {
  const { t } = useLanguage();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((value) => value + 1), ROTATE_MS / SOCIAL_PROOF_TILES.length);
    return () => window.clearInterval(id);
  }, []);
  const features = [
    {
      title: t("homeFeatures.modernTitle"),
      desc: t("homeFeatures.modernText"),
    },
    {
      title: t("homeFeatures.deliveryTitle"),
      desc: t("homeFeatures.deliveryText"),
    },
    {
      title: t("homeFeatures.supportTitle"),
      desc: t("homeFeatures.supportText"),
    },
  ];

  return (
    <>
      {/* Why CLAMP — editorial numbered columns, no cards */}
      <section id="about" className="bg-black text-white">
        <div className="mx-auto max-w-[1580px] px-4 pb-20 pt-20 sm:px-6 lg:px-8 lg:pb-28 lg:pt-28">
          <h2 className="mb-12 max-w-3xl text-4xl leading-[0.95] sm:text-5xl lg:mb-16 lg:text-6xl">
            {t("homeFeatures.title")}
          </h2>

          <ol className="grid border-t border-white/15 md:grid-cols-3">
            {features.map((feature, index) => (
              <li
                key={feature.title}
                className="border-b border-white/15 py-8 md:border-b-0 md:border-l md:px-8 md:py-10 md:first:border-l-0 md:first:pl-0"
              >
                <span className="font-[family-name:var(--font-heading)] text-sm font-extrabold tracking-[0.12em] text-[#FFED00]">
                  {pad(index + 1)}
                </span>
                <h3 className="mt-10 text-2xl leading-none sm:text-3xl md:mt-16">
                  {feature.title}
                </h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/60">
                  {feature.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="overflow-hidden bg-[#0f1726] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-10 text-xs font-black uppercase tracking-[0.2em] text-[#FFED00]">
            {t("homeSocial.eyebrow")}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {SOCIAL_PROOF_TILES.map((tile, tileIndex) => {
              // Tiles change one after another: every tick advances exactly one tile.
              const step = Math.floor((tick + SOCIAL_PROOF_TILES.length - 1 - tileIndex) / SOCIAL_PROOF_TILES.length);
              const active = Math.max(step, 0) % tile.images.length;
              return (
                <figure
                  key={tileIndex}
                  className={`relative aspect-[4/5] overflow-hidden bg-black shadow-[0_18px_50px_rgba(0,0,0,0.35)] ${tile.className}`}
                >
                  {tile.images.map((image, imageIndex) => (
                    <Image
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                      className={`object-cover transition-opacity duration-1000 ${
                        imageIndex === active ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden={imageIndex !== active}
                    />
                  ))}
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
