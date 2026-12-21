import type { Metadata } from "next";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactCta from "@/components/ContactCta";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { getPublicProductBySlug } from "@/lib/products";
import { localizePath, type Language } from "@/lib/i18n";

/**
 * Página de aterrizaje (SEO) del alquiler de la Sony FX5, en español e inglés.
 * Precio e imagen salen del producto "sony-fx5" de la base de datos, para que
 * coincidan siempre con el catálogo. El adaptador PL se suma a la tarifa del kit.
 */
export const FX5_PRODUCT_SLUG = "sony-fx5";
export const FX5_LANDING_PATH = "/alquiler-sony-fx5";
const FALLBACK_DAY_RATE = 150;
const PL_ADAPTER_DAY_RATE = 50;

type Copy = {
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  title: string;
  heroText: string;
  perDay: string;
  exVat: string;
  fromLabel: string;
  quoteCta: string;
  productCta: string;
  imageAlt: string;
  introTitle: string;
  intro: string[];
  featuresTitle: string;
  features: Array<{ title: string; text: string }>;
  kitsEyebrow: string;
  kitsTitle: string;
  kits: Array<{ name: string; items: string[]; withAdapter: boolean }>;
  kitsNote: string;
  shippingTitle: string;
  shipping: string[];
  usesTitle: string;
  uses: string[];
  faqTitle: string;
  faq: (dayRate: number, plRate: number) => Array<{ q: string; a: string }>;
  areaServed: string;
  ctaEyebrow: string;
  ctaTitle: string;
  unitText: string;
};

const KIT_ES = [
  "Cámara Sony FX5",
  "Cage Tilta",
  "2 baterías NP-SA100 y cargador",
  "2 tarjetas CFexpress Tipo A de 200 GB",
  "Lector de tarjetas CFexpress Tipo A",
];

const KIT_EN = [
  "Sony FX5 camera body",
  "Tilta cage",
  "2× NP-SA100 batteries and charger",
  "2× 200 GB CFexpress Type A cards",
  "CFexpress Type A card reader",
];

const COPY: Record<Language, Copy> = {
  es: {
    metaTitle: "Alquiler de Sony FX5 con envío a toda España",
    metaDescription:
      "Alquila la Sony FX5 con cage, baterías, tarjetas CFexpress y opción de montura PL. Entrega en set en Alicante y envío a cualquier punto de España para rodajes.",
    kicker: "Disponible ya · Envío a toda España",
    title: "Alquiler de Sony FX5",
    heroText:
      "La nueva cámara de cine full frame de Sony, lista para rodar: kit completo con cage, baterías y tarjetas, y opción de ópticas PL. La entregamos en set en Alicante y la enviamos a cualquier punto de España.",
    perDay: "/ día",
    exVat: "IVA no incl.",
    fromLabel: "Kit desde",
    quoteCta: "Pedir presupuesto",
    productCta: "Ver ficha técnica",
    imageAlt: "Sony FX5, cámara de cine full frame de alquiler en CLAMP",
    introTitle: "Una FX5 disponible para tu rodaje",
    intro: [
      "La FX5 es la última incorporación a la gama Cinema Line de Sony, entre la FX3 y la FX6. Lleva a un cuerpo compacto funciones que hasta ahora estaban en la VENICE 2 y la BURANO, como la grabación open gate y el RAW interno.",
      "Al ser tan reciente, todavía hay pocas unidades en alquiler. En CLAMP la tenemos disponible en kit, preparada para rodar desde el primer día, y la enviamos a producciones de toda España.",
    ],
    featuresTitle: "Por qué la FX5",
    features: [
      {
        title: "Open gate 5K",
        text: "Graba con todo el sensor full frame en 3:2 hasta 60p, para reencuadrar después en horizontal, vertical o cuadrado.",
      },
      {
        title: "X-OCN RAW interno",
        text: "RAW de 16 bits sin grabador externo, además de XAVC HS, XAVC S y XAVC S-I. 4.5K hasta 120p y FHD hasta 240p.",
      },
      {
        title: "Triple ISO base",
        text: "800, 4.000 y 12.800 ISO, con más de 15 pasos de rango dinámico en S-Log3. Imagen limpia de día y de noche.",
      },
      {
        title: "Compacta",
        text: "734 g con batería y tarjeta. Cabe en un gimbal, un coche o un rig ligero sin perder calidad de cine.",
      },
    ],
    kitsEyebrow: "Kits de alquiler",
    kitsTitle: "Qué incluye",
    kits: [
      { name: "Kit FX5", items: KIT_ES, withAdapter: false },
      {
        name: "Kit FX5 + montura PL",
        items: [
          ...KIT_ES,
          "Adaptador PL a E Tilta Nucleus con kit de doble motor Nano II para foco e iris",
        ],
        withAdapter: true,
      },
    ],
    kitsNote:
      "Ópticas y discos duros no incluidos. Precios por jornada, IVA no incluido; los rodajes de varios días se presupuestan según calendario.",
    shippingTitle: "Alquiler en Alicante y envío a toda España",
    shipping: [
      "En la provincia de Alicante entregamos la cámara en set y la recogemos al terminar. Si ruedas en otro punto de España, te la enviamos en 24-48 horas y coordinamos la devolución para que llegue a tiempo a tu primera jornada.",
      "Dinos la localización y las fechas de rodaje al pedir presupuesto y te confirmamos disponibilidad, plazos y coste del envío.",
    ],
    faqTitle: "Preguntas frecuentes",
    usesTitle: "Para qué rodajes",
    uses: ["Publicidad", "Cine y series", "Videoclips", "Contenido de marca", "Documental"],
    faq: (dayRate, plRate) => [
      {
        q: "¿Cuánto cuesta alquilar la Sony FX5?",
        a: `El kit FX5 cuesta ${dayRate} € por jornada y el kit con adaptador PL, ${plRate} € por jornada, IVA no incluido. Para rodajes de varios días te preparamos un presupuesto ajustado a tu calendario.`,
      },
      {
        q: "¿Enviáis la FX5 fuera de Alicante?",
        a: "Sí, a cualquier punto de España. En la provincia de Alicante la entregamos y recogemos en set; al resto la enviamos en 24-48 horas y coordinamos la devolución. El coste depende del destino y las fechas.",
      },
      {
        q: "¿Qué incluye el alquiler?",
        a: "Cámara, cage Tilta, 2 baterías NP-SA100 con cargador, 2 tarjetas CFexpress Tipo A de 200 GB y lector de tarjetas. Ópticas y discos duros no están incluidos.",
      },
      {
        q: "¿Puedo usar ópticas PL?",
        a: `Sí. Con el adaptador Tilta Nucleus de montura PL a E, que incluye un kit de doble motor Nano II para controlar foco e iris. El kit con adaptador cuesta ${plRate} € por jornada.`,
      },
      {
        q: "¿Con cuánta antelación debo reservarla?",
        a: "Es una cámara muy solicitada y hay pocas unidades, así que conviene confirmar fechas cuanto antes. Escríbenos con tus fechas y te decimos al momento si está libre.",
      },
    ],
    areaServed: "España",
    ctaEyebrow: "¿Ruedas con la FX5?",
    ctaTitle: "Envíanos tus fechas y localización.",
    unitText: "día",
  },
  en: {
    metaTitle: "Sony FX5 Rental in Spain, Shipped Nationwide",
    metaDescription:
      "Rent the Sony FX5 in Spain: full kit with cage, batteries, CFexpress cards and optional PL mount. Delivered to set in Alicante or shipped anywhere in Spain.",
    kicker: "Available now · Shipped anywhere in Spain",
    title: "Sony FX5 rental in Spain",
    heroText:
      "Sony's new full-frame cinema camera, ready to shoot: a complete kit with cage, batteries and cards, plus an optional PL mount. Delivered to your set in Alicante or shipped anywhere in Spain.",
    perDay: "/ day",
    exVat: "ex. VAT",
    fromLabel: "Kit from",
    quoteCta: "Request a quote",
    productCta: "View specs",
    imageAlt: "Sony FX5 full-frame cinema camera for rent at CLAMP, Spain",
    introTitle: "An FX5 ready for your shoot",
    intro: [
      "The FX5 is the newest Sony Cinema Line camera, sitting between the FX3 and the FX6. It brings features from the VENICE 2 and BURANO, such as open gate recording and internal RAW, into a compact body.",
      "Because it is so new, few rental units are available in Spain. CLAMP has it ready to shoot as a complete kit and ships it to productions anywhere in the country, including visiting crews flying in without their own camera package.",
    ],
    featuresTitle: "Why the FX5",
    features: [
      {
        title: "5K open gate",
        text: "Records the full 3:2 full-frame sensor up to 60p, so you can reframe later for horizontal, vertical or square delivery.",
      },
      {
        title: "Internal X-OCN RAW",
        text: "16-bit RAW with no external recorder, plus XAVC HS, XAVC S and XAVC S-I. 4.5K up to 120p and FHD up to 240p.",
      },
      {
        title: "Triple base ISO",
        text: "800, 4,000 and 12,800 ISO, with 15+ stops of dynamic range in S-Log3. Clean images by day and by night.",
      },
      {
        title: "Compact",
        text: "734 g with battery and card. Fits on a gimbal, a car mount or a light rig without giving up cinema image quality.",
      },
    ],
    kitsEyebrow: "Rental kits",
    kitsTitle: "What's in the kit",
    kits: [
      { name: "FX5 kit", items: KIT_EN, withAdapter: false },
      {
        name: "FX5 kit + PL mount",
        items: [
          ...KIT_EN,
          "Tilta Nucleus PL to E adapter with Nano II dual-motor kit for focus and iris",
        ],
        withAdapter: true,
      },
    ],
    kitsNote:
      "Lenses and hard drives not included. Daily rates excluding VAT; multi-day shoots are quoted to your schedule.",
    shippingTitle: "Rental in Alicante, shipping across Spain",
    shipping: [
      "In the Alicante province we deliver the camera to your set and collect it after wrap. If you are shooting anywhere else in Spain, we ship it to you within 24-48 hours and arrange the return so it arrives in time for your first shooting day.",
      "Send us your location and shooting dates with your quote request and we will confirm availability, timing and shipping cost. Quotes and communication in English.",
    ],
    faqTitle: "FAQ",
    usesTitle: "Made for",
    uses: ["Commercials", "Film & TV", "Music videos", "Branded content", "Documentary"],
    faq: (dayRate, plRate) => [
      {
        q: "How much does it cost to rent the Sony FX5?",
        a: `The FX5 kit is €${dayRate} per day and the kit with PL adapter is €${plRate} per day, excluding VAT. Multi-day shoots are quoted to your schedule.`,
      },
      {
        q: "Do you ship the FX5 outside Alicante?",
        a: "Yes, anywhere in Spain. In the Alicante province we deliver and collect on set; elsewhere we ship it within 24-48 hours and arrange the return. Cost depends on destination and dates.",
      },
      {
        q: "What is included in the rental?",
        a: "Camera body, Tilta cage, 2× NP-SA100 batteries with charger, 2× 200 GB CFexpress Type A cards and a card reader. Lenses and hard drives are not included.",
      },
      {
        q: "Can I use PL lenses?",
        a: `Yes, with the Tilta Nucleus PL to E adapter, which includes a Nano II dual-motor kit for focus and iris control. The kit with adapter is €${plRate} per day.`,
      },
      {
        q: "How far ahead should we book?",
        a: "The FX5 is in high demand and few units are available, so confirm your dates as early as possible. Send us your dates and we will tell you straight away if it is free.",
      },
    ],
    areaServed: "Spain",
    ctaEyebrow: "Shooting with the FX5?",
    ctaTitle: "Send us your dates and location.",
    unitText: "day",
  },
};

export async function generateFx5Metadata(lang: Language): Promise<Metadata> {
  const c = COPY[lang];
  const product = await getPublicProductBySlug(FX5_PRODUCT_SLUG).catch(() => null);

  return createPageMetadata({
    title: c.metaTitle,
    description: c.metaDescription,
    path: FX5_LANDING_PATH,
    image: product?.image,
    lang,
  });
}

export default async function Fx5LandingView({ lang }: { lang: Language }) {
  const c = COPY[lang];
  const product = await getPublicProductBySlug(FX5_PRODUCT_SLUG).catch(() => null);
  const dayRate = product?.price || FALLBACK_DAY_RATE;
  const plRate = dayRate + PL_ADAPTER_DAY_RATE;
  const href = (esPath: string) => localizePath(esPath, lang);
  const productPath = `/producto/${FX5_PRODUCT_SLUG}`;
  const faqItems = c.faq(dayRate, plRate);
  const formatPrice = (value: number) => `${value}€`;

  const pageUrl = `${SITE_URL}${href(FX5_LANDING_PATH)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Sony FX5",
      brand: { "@type": "Brand", name: "Sony" },
      category: "Camera",
      description: c.metaDescription,
      image: product?.image ? `${SITE_URL}${product.image}` : undefined,
      offers: {
        "@type": "Offer",
        url: pageUrl,
        price: dayRate,
        priceCurrency: "EUR",
        businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
        availability: "https://schema.org/InStock",
        seller: { "@id": `${SITE_URL}/#business` },
        areaServed: { "@type": "Country", name: c.areaServed },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: dayRate,
          priceCurrency: "EUR",
          unitCode: "DAY",
          unitText: c.unitText,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main className="bg-black text-white">
        {/* Hero */}
        <section className="border-b border-white/10">
          <div className="mx-auto grid max-w-[1580px] gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[7fr_5fr] lg:items-end lg:px-8 lg:pb-20 lg:pt-40">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFED00]">
                {c.kicker}
              </p>
              <h1 className="max-w-4xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">{c.title}</h1>
              <p className="mt-8 max-w-2xl border-t border-white/20 pt-8 text-base leading-relaxed text-white/70 sm:text-lg">
                {c.heroText}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={href("/contacto")}
                  className="group inline-flex items-center justify-between gap-6 bg-[#FFED00] px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-white"
                >
                  {c.quoteCta}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <Link
                  href={href(productPath)}
                  className="inline-flex items-center justify-center border border-white/60 px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
                >
                  {c.productCta}
                </Link>
              </div>
            </div>
            <div>
              {product?.image && (
                <div className="flex aspect-[4/3] items-center justify-center bg-white p-8 sm:p-12">
                  <ProductImage src={product.image} alt={c.imageAlt} sizes="(min-width: 1024px) 50vw, 100vw" />
                </div>
              )}
              <p className="flex items-baseline justify-between gap-4 border-b border-white/20 py-4 text-sm uppercase tracking-[0.14em] text-white/50">
                <span>{c.fromLabel}</span>
                <span>
                  <span className="text-2xl font-black text-white">{formatPrice(dayRate)}</span> {c.perDay}{" "}
                  <span className="text-[0.65rem] text-white/35">{c.exVat}</span>
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section className="bg-[#f7f7f4] px-4 py-14 text-black sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[280px_1px_1fr] lg:items-start lg:gap-12">
            <div className="lg:text-right">
              <h2 className="text-3xl font-black uppercase leading-tight tracking-[0.02em] sm:text-4xl">
                {c.introTitle}
              </h2>
            </div>
            <div className="hidden h-full min-h-28 bg-black/15 lg:block" aria-hidden="true" />
            <div className="max-w-4xl space-y-4 text-lg font-medium leading-relaxed text-black/60">
              {c.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Características */}
        <section className="bg-black text-white">
          <div className="mx-auto max-w-[1580px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <h2 className="mb-12 max-w-3xl text-4xl leading-[0.95] sm:text-5xl lg:mb-16 lg:text-6xl">
              {c.featuresTitle}
            </h2>
            <ol className="grid border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
              {c.features.map((feature, index) => (
                <li
                  key={feature.title}
                  className="border-b border-white/15 py-8 md:px-8 md:py-10 md:odd:pl-0 lg:border-b-0 lg:border-l lg:odd:pl-8 lg:first:border-l-0 lg:first:pl-0"
                >
                  <span className="font-[family-name:var(--font-heading)] text-sm font-extrabold tracking-[0.12em] text-[#FFED00]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-10 text-2xl leading-none sm:text-3xl lg:mt-16">{feature.title}</h3>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-white/60">{feature.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Kits */}
        <section className="border-t border-white/10 bg-black text-white">
          <div className="mx-auto max-w-[1580px] px-4 py-20 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFED00]">
                {c.kitsEyebrow}
              </p>
              <h2 className="text-4xl leading-[0.95] sm:text-5xl">{c.kitsTitle}</h2>
            </div>
            <div className="grid gap-px border border-white/15 bg-white/15 lg:grid-cols-2">
              {c.kits.map((kit) => (
                <div key={kit.name} className="bg-black p-6 sm:p-8">
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/15 pb-5">
                    <h3 className="text-2xl leading-none sm:text-3xl">{kit.name}</h3>
                    <p className="shrink-0 text-sm uppercase tracking-[0.14em] text-white/50">
                      <span className="text-2xl font-black text-white">
                        {formatPrice(kit.withAdapter ? plRate : dayRate)}
                      </span>{" "}
                      {c.perDay}
                    </p>
                  </div>
                  <ul>
                    {kit.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-4 border-b border-white/15 py-4 text-white/80 last:border-b-0"
                      >
                        <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-[#FFED00]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white/50">{c.kitsNote}</p>
            <Link
              href={href(productPath)}
              className="group mt-10 inline-flex w-fit items-center gap-8 border border-white/60 px-6 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white hover:text-black"
            >
              {c.productCta}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </section>

        {/* Envío */}
        <section className="bg-[#f7f7f4] px-4 py-16 text-black sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto grid max-w-[1580px] gap-10 lg:grid-cols-[1fr_1fr]">
            <h2 className="max-w-xl text-4xl leading-[0.95] sm:text-5xl">{c.shippingTitle}</h2>
            <div className="max-w-xl space-y-4 text-lg font-medium leading-relaxed text-black/60">
              {c.shipping.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="pt-4">
                <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-black/45">
                  {c.usesTitle}
                </p>
                <ul className="flex flex-wrap gap-px border border-black/15 bg-black/15">
                  {c.uses.map((use) => (
                    <li
                      key={use}
                      className="bg-[#f7f7f4] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-black/70"
                    >
                      {use}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-black px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="mx-auto grid max-w-[1580px] gap-10 lg:grid-cols-[1fr_2fr]">
            <h2 className="text-4xl leading-[0.95] sm:text-5xl">{c.faqTitle}</h2>
            <div className="border-t border-white/15">
              {faqItems.map((item) => (
                <details key={item.q} className="group border-b border-white/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-medium text-white marker:content-none [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-white/25 text-base leading-none text-[#FFED00] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-white/60">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <ContactCta eyebrow={c.ctaEyebrow} title={c.ctaTitle} />
      <Footer />
    </>
  );
}
