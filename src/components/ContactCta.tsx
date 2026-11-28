"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactCta({
  eyebrow,
  title,
}: {
  /** Textos propios para una página concreta; si faltan, se usan los generales. */
  eyebrow?: string;
  title?: string;
} = {}) {
  const { t, href } = useLanguage();

  return (
    <section className="border-b-[10px] border-[#FFED00] bg-black px-4 py-16 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-white/35">
            {eyebrow ?? t("cta.eyebrow")}
          </p>
          <h2 className="mt-4 max-w-5xl text-3xl font-black uppercase leading-tight tracking-[0.02em] sm:text-4xl lg:text-5xl">
            {title ?? t("cta.title")}
          </h2>
        </div>
        <Link
          href={href("/contacto")}
          className="inline-flex w-fit items-center gap-8 bg-[#FFED00] px-7 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white"
        >
          {t("cta.button")}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
