import type { Metadata } from "next";
import { hasEnglishVersion, languageAlternates, localizePath, type Language } from "@/lib/i18n";

export const SITE_URL = "https://www.clamp-lightrental.com";
export const SITE_NAME = "CLAMP Light Rental";
export const DEFAULT_OG_IMAGE = "/og-image.png";
export const DEFAULT_DESCRIPTION =
  "Alquiler de equipos de iluminación profesional para rodajes de cine, publicidad y fotografía en Alicante y la costa mediterránea española.";
export const DEFAULT_DESCRIPTION_EN =
  "Professional film lighting rental in Alicante, Spain. Gear delivered to set, collected after wrap and English-speaking lighting crew for international productions shooting on the Costa Blanca.";

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  /** Idioma de la página. `path` es siempre la ruta ESPAÑOLA de referencia. */
  lang?: Language;
  /** @deprecated usa `lang` */
  locale?: "en_US" | "en_GB" | "es_ES";
};

/** Google corta los títulos a partir de unos 60 caracteres. */
const MAX_TITLE_LENGTH = 60;

/**
 * Título final con la marca: "Título | CLAMP Light Rental" si cabe en 60
 * caracteres, si no "Título | CLAMP", y si tampoco cabe, el título solo.
 * Se devuelve como `absolute` para que la plantilla del layout no añada otra marca.
 */
export function brandedTitle(title: string): string {
  for (const suffix of [` | ${SITE_NAME}`, " | CLAMP"]) {
    if (title.length + suffix.length <= MAX_TITLE_LENGTH) return `${title}${suffix}`;
  }
  return title;
}

/** Recorta una descripción a ~155 caracteres sin partir palabras (Google corta a partir de ~160). */
export function trimDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  lang = "es",
}: PageMetadataOptions): Metadata {
  const url = localizePath(path, lang);
  const translated = hasEnglishVersion(path);
  const ogLocale = lang === "en" ? "en_GB" : "es_ES";

  const fullTitle = brandedTitle(title);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: {
      canonical: url,
      ...(translated && !noIndex ? { languages: languageAlternates(path) } : {}),
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: ogLocale,
      ...(translated ? { alternateLocale: lang === "en" ? ["es_ES"] : ["en_GB"] } : {}),
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1024,
          height: 1024,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
