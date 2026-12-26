import type { LandingContent } from "@/components/LandingView";
import type { Language } from "@/lib/i18n";

/**
 * Páginas de ubicación (SEO local) para las localidades de la Costa Blanca
 * donde más se rueda. Cada ciudad tiene contenido propio en español e inglés
 * (localizaciones, logística y preguntas frecuentes distintas), para que no
 * sean páginas duplicadas con el nombre cambiado.
 *
 * Público: rodajes de cine, series, publicidad y fotografía. Nunca eventos.
 */

export type LocationSlug = "benidorm" | "altea" | "calpe" | "javea";

type LocalizedPage = {
  meta: { title: string; description: string };
  content: LandingContent;
};

/** Rutas españolas de referencia (las inglesas salen de ROUTE_PAIRS en i18n). */
export const LOCATION_PATHS: Record<LocationSlug, string> = {
  benidorm: "/alquiler-iluminacion-benidorm",
  altea: "/alquiler-iluminacion-altea",
  calpe: "/alquiler-iluminacion-calpe",
  javea: "/alquiler-iluminacion-javea",
};

export const LOCATION_NAMES: Record<LocationSlug, Record<Language, string>> = {
  benidorm: { es: "Benidorm", en: "Benidorm" },
  altea: { es: "Altea", en: "Altea" },
  calpe: { es: "Calpe", en: "Calpe" },
  javea: { es: "Jávea", en: "Jávea (Xàbia)" },
};

export const LOCATION_ORDER: LocationSlug[] = ["benidorm", "altea", "calpe", "javea"];

/** Enlaces al resto de ciudades (y a la página de la provincia) desde una ciudad. */
function otherLocations(current: LocationSlug, lang: Language) {
  const cities = LOCATION_ORDER.filter((slug) => slug !== current).map((slug) => ({
    label:
      lang === "es"
        ? `Alquiler de iluminación en ${LOCATION_NAMES[slug].es}`
        : `Lighting rental in ${LOCATION_NAMES[slug].en}`,
    href: LOCATION_PATHS[slug],
  }));
  return [
    ...cities,
    {
      label: lang === "es" ? "Toda la provincia de Alicante" : "Anywhere in Alicante province",
      href: "/alquiler-iluminacion-alicante",
    },
  ];
}

/** Enlaces a las cuatro ciudades, para las páginas generales. */
export function locationLinks(lang: Language) {
  return LOCATION_ORDER.map((slug) => ({
    label:
      lang === "es"
        ? `Alquiler de iluminación en ${LOCATION_NAMES[slug].es}`
        : `Lighting rental in ${LOCATION_NAMES[slug].en}`,
    href: LOCATION_PATHS[slug],
  }));
}

const CTA_ES = { catalogCta: "Ver catálogo", quoteCta: "Pedir presupuesto" };
const CTA_EN = { catalogCta: "View catalog", quoteCta: "Request a quote" };

/*
 * Lo que cuenta cada página sale de lo que Raúl ha hecho en cada zona
 * (dic. 2026). No añadir clientes, proyectos ni detalles que él no haya dado.
 * CLAMP alquila material para publicidad, foto, videoclips y cortometrajes;
 * en largometrajes y series solo pone técnicos.
 */
const PAGES: Record<LocationSlug, Record<Language, LocalizedPage>> = {
  // ───────────────────────────── BENIDORM ─────────────────────────────
  benidorm: {
    es: {
      meta: {
        title: "Alquiler de Iluminación para Rodajes en Benidorm",
        description:
          "Alquiler de iluminación para publicidad y cortometrajes en Benidorm, y técnicos para cualquier rodaje. Entrega en set desde Alicante, a 30 minutos.",
      },
      content: {
        hero: {
          kicker: "Benidorm",
          title: "Alquiler de iluminación para rodajes en Benidorm",
          text: "Luz, grip y energía para publicidad y cortometrajes, y gaffers y eléctricos para cualquier rodaje. Estamos a media hora, en San Juan de Alicante.",
          ...CTA_ES,
        },
        intro: {
          title: "Lo que hacemos en Benidorm",
          paragraphs: [
            "Es donde más trabajamos. Llevamos material a producciones de publicidad y cortometrajes, y trabajamos allí con nuestros técnicos, tanto en anuncios como en largometrajes.",
            "En los largometrajes ponemos el equipo humano, no el material: gaffers y eléctricos que se suman al equipo de la producción.",
          ],
        },
        useCases: {
          title: "Dónde se rueda",
          items: [
            {
              title: "Paseos de Levante y Poniente",
              text: "El plano del skyline. De noche, focos y tubos a batería para no depender de un punto de luz.",
            },
            {
              title: "Hoteles y apartamentos",
              text: "Interiores en altura con ventanales al mar. Hace falta potencia para equilibrar la ventana.",
            },
            {
              title: "Playas",
              text: "Sol duro y arena: marcos de difusión grandes, banderas y sacos de lastre.",
            },
          ],
        },
        coverage: {
          title: "Entrega y recogida",
          text: "Desde el almacén llegamos en unos 30 minutos por la AP-7. Entregamos en el set, el hotel o la oficina de producción, y si algo falla durante el rodaje podemos reponerlo el mismo día.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a media hora de Benidorm" },
          links: otherLocations("benidorm", "es"),
        },
        faq: {
          title: "Preguntas frecuentes",
          items: [
            {
              q: "¿Alquiláis material para largometrajes o series?",
              a: "No. En largometrajes y series trabajamos como equipo técnico, con gaffers y eléctricos. El material lo alquilamos para publicidad, fotografía, videoclips y cortometrajes.",
            },
            {
              q: "¿Quién da los permisos de rodaje en Benidorm?",
              a: "La Benidorm Film Office, del Ayuntamiento, tramita los rodajes en la vía pública. Los cortes de tráfico y los avisos a vecinos se piden con al menos cinco días de antelación.",
            },
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film Lighting Rental in Benidorm",
        description:
          "Lighting rental for commercials and short films in Benidorm, plus gaffers and electricians for any shoot. Delivered to set from Alicante, 30 minutes away.",
      },
      content: {
        hero: {
          kicker: "Benidorm · Spain",
          title: "Lighting rental for shoots in Benidorm",
          text: "Lights, grip and power for commercials and short films, and gaffers and electricians for any shoot. We are half an hour away, in San Juan de Alicante.",
          ...CTA_EN,
        },
        intro: {
          title: "Our work in Benidorm",
          paragraphs: [
            "It is where we work most. We deliver gear to commercials and short films, and we work there with our own crew on both commercials and feature films.",
            "On feature films we supply people, not gear: gaffers and electricians who join the production's crew. Everything can be handled in English.",
          ],
        },
        useCases: {
          title: "Where crews shoot",
          items: [
            {
              title: "Levante & Poniente promenades",
              text: "The skyline shot. At night, battery-powered fixtures and tubes so you don't depend on a mains supply.",
            },
            {
              title: "Hotels & apartments",
              text: "High-floor interiors with sea-facing windows. You need output to balance the window.",
            },
            {
              title: "Beaches",
              text: "Hard sun and sand: large diffusion frames, flags and sandbags.",
            },
          ],
        },
        coverage: {
          title: "Delivery and pick-up",
          text: "From our warehouse it is about 30 minutes on the AP-7. We deliver to your set, hotel or production office, and if something fails during the shoot we can replace it the same day.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 30 minutes from Benidorm" },
          links: otherLocations("benidorm", "en"),
        },
        faq: {
          title: "FAQ",
          items: [
            {
              q: "Do you rent gear for feature films or series?",
              a: "No. On features and series we work as crew, with gaffers and electricians. We rent gear for commercials, photo shoots, music videos and short films.",
            },
            {
              q: "Who issues filming permits in Benidorm?",
              a: "The Benidorm Film Office, part of the city council, handles filming in public spaces. Road closures and notices to residents need at least five days' notice.",
            },
          ],
        },
      },
    },
  },

  // ───────────────────────────── ALTEA ─────────────────────────────
  altea: {
    es: {
      meta: {
        title: "Alquiler de Iluminación para Rodajes en Altea",
        description:
          "Alquiler de iluminación para sesiones de fotos y producciones de vídeo de publicidad en Altea. Entrega en la localización desde Alicante.",
      },
      content: {
        hero: {
          kicker: "Altea",
          title: "Alquiler de iluminación para rodajes en Altea",
          text: "Luz y grip para sesiones de fotos y producciones de vídeo pequeñas, entregados en la localización.",
          ...CTA_ES,
        },
        intro: {
          title: "Lo que hacemos en Altea",
          paragraphs: [
            "En Altea trabajamos sobre todo en sesiones de fotos y producciones de vídeo pequeñas, siempre de publicidad. Son equipos reducidos, así que preparamos paquetes compactos y fáciles de mover.",
            "Si hace falta, sumamos un asistente de foto o un eléctrico.",
          ],
        },
        useCases: {
          title: "Dónde se rueda",
          items: [
            {
              title: "Casco antiguo",
              text: "Calles estrechas y empinadas donde no entra una furgoneta. Material a batería que se pueda subir en carro.",
            },
            {
              title: "Villas",
              text: "Terrazas y piscinas con vistas al mar. Telas y banderas para controlar el sol.",
            },
            {
              title: "Paseo y playas",
              text: "Playas de cantos rodados y el paseo marítimo. Sacos de lastre para el viento.",
            },
          ],
        },
        coverage: {
          title: "Entrega y recogida",
          text: "Altea está a unos 40 minutos del almacén por la AP-7. Entregamos en la villa, el hotel o el punto más cercano al set. Para el casco antiguo, dinos dónde puede parar la furgoneta.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a 40 minutos de Altea" },
          links: otherLocations("altea", "es"),
        },
        faq: {
          title: "Preguntas frecuentes",
          items: [
            {
              q: "¿Qué permisos necesito para rodar en la calle?",
              a: "Los rodajes en la vía pública se piden al Ayuntamiento de Altea. En una villa privada basta con el acuerdo con la propiedad, salvo que ocupes la calle con vehículos o material.",
            },
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film & Photo Lighting Rental in Altea",
        description:
          "Lighting rental for photo shoots and small commercial video productions in Altea, delivered to your location from Alicante.",
      },
      content: {
        hero: {
          kicker: "Altea · Spain",
          title: "Lighting rental for shoots in Altea",
          text: "Lights and grip for photo shoots and small video productions, delivered to your location.",
          ...CTA_EN,
        },
        intro: {
          title: "Our work in Altea",
          paragraphs: [
            "In Altea we mostly work on photo shoots and small video productions, always commercial. Crews are small, so we put together compact packages that are easy to move.",
            "If you need extra hands, we can add a photo assistant or an electrician.",
          ],
        },
        useCases: {
          title: "Where crews shoot",
          items: [
            {
              title: "Old town",
              text: "Narrow, steep streets where a van can't get in. Battery-powered gear that can go up on a cart.",
            },
            {
              title: "Villas",
              text: "Terraces and pools over the sea. Fabric and flags to control the sun.",
            },
            {
              title: "Seafront & beaches",
              text: "Pebble beaches and the promenade. Sandbags for the wind.",
            },
          ],
        },
        coverage: {
          title: "Delivery and pick-up",
          text: "Altea is about 40 minutes from our warehouse on the AP-7. We deliver to the villa, hotel or the closest point to set. For the old town, tell us where the van can stop.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 40 minutes from Altea" },
          links: otherLocations("altea", "en"),
        },
        faq: {
          title: "FAQ",
          items: [
            {
              q: "What permits do we need to film on the street?",
              a: "Filming in public spaces is requested from Altea town council. In a private villa the owner's agreement is enough, unless vehicles or gear occupy the street.",
            },
          ],
        },
      },
    },
  },

  // ───────────────────────────── CALPE ─────────────────────────────
  calpe: {
    es: {
      meta: {
        title: "Alquiler de Iluminación en Calpe y la Muralla Roja",
        description:
          "Hemos trabajado en muchos rodajes de publicidad en la Muralla Roja de Calpe. Alquiler de luz y grip con entrega en set desde Alicante.",
      },
      content: {
        hero: {
          kicker: "Calpe · Muralla Roja",
          title: "Alquiler de iluminación para rodajes en Calpe y la Muralla Roja",
          text: "Hemos trabajado muchas veces en la Muralla Roja, una de las localizaciones más pedidas por la publicidad. Llevamos el material desde Alicante y lo recogemos al terminar.",
          ...CTA_ES,
        },
        intro: {
          title: "Lo que hacemos en Calpe",
          paragraphs: [
            "En Calpe trabajamos en publicidad, y la mayoría de esos rodajes han sido en la Muralla Roja, el edificio de Ricardo Bofill en la Manzanera.",
            "Es un edificio de viviendas. El permiso para rodar se negocia con la comunidad de propietarios a través de su administración, que tiene sus propias tarifas, y se rueda en las zonas comunes. Conviene cerrarlo antes de reservar el material.",
          ],
        },
        useCases: {
          title: "Dónde se rueda",
          items: [
            {
              title: "La Muralla Roja",
              text: "Patios, escaleras y pasarelas. Material ligero que se pueda mover a mano entre niveles.",
            },
            {
              title: "Peñón de Ifach",
              text: "Parque natural: necesita autorización del parque y limita vehículos y material pesado.",
            },
            {
              title: "Playas y Las Salinas",
              text: "Arenal-Bol, la Fossa y la laguna de Las Salinas. Marcos de difusión, banderas y lastre.",
            },
          ],
        },
        coverage: {
          title: "Entrega y recogida",
          text: "Calpe está a unos 45 minutos del almacén por la AP-7. Entregamos en el set o el hotel y recogemos al terminar. Para rodajes al amanecer, dejamos el material la tarde anterior.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a 45 minutos de Calpe" },
          links: otherLocations("calpe", "es"),
        },
        faq: {
          title: "Preguntas frecuentes",
          items: [
            {
              q: "¿Cómo se consigue permiso para rodar en la Muralla Roja?",
              a: "Se acuerda con la comunidad de propietarios a través de la empresa que la administra. Tienen tarifa propia y el rodaje se hace en las zonas comunes, no en las viviendas.",
            },
            {
              q: "¿Se puede rodar en el Peñón de Ifach?",
              a: "Es un parque natural, así que hace falta autorización del parque además de la del Ayuntamiento. Mejor un paquete ligero y a batería.",
            },
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Lighting Rental in Calpe & La Muralla Roja",
        description:
          "We have worked on many commercial shoots at La Muralla Roja in Calpe. Lighting and grip rental delivered to set from Alicante.",
      },
      content: {
        hero: {
          kicker: "Calpe · La Muralla Roja · Spain",
          title: "Lighting rental for shoots in Calpe and La Muralla Roja",
          text: "We have worked at La Muralla Roja many times. It is one of the most requested locations for commercials. We bring the gear from Alicante and collect it after wrap.",
          ...CTA_EN,
        },
        intro: {
          title: "Our work in Calpe",
          paragraphs: [
            "In Calpe we work on commercials, and most of those shoots have been at La Muralla Roja, Ricardo Bofill's building in La Manzanera.",
            "It is a residential building. Permission to film is negotiated with the residents' association through its property manager, which has its own rates, and filming happens in the common areas. Sort it out before you book the gear.",
          ],
        },
        useCases: {
          title: "Where crews shoot",
          items: [
            {
              title: "La Muralla Roja",
              text: "Courtyards, stairs and walkways. Light gear that can be carried between levels.",
            },
            {
              title: "Peñón de Ifach",
              text: "A natural park: it needs the park's authorisation and restricts vehicles and heavy gear.",
            },
            {
              title: "Beaches & Las Salinas",
              text: "Arenal-Bol, La Fossa and the Las Salinas lagoon. Diffusion frames, flags and sandbags.",
            },
          ],
        },
        coverage: {
          title: "Delivery and pick-up",
          text: "Calpe is about 45 minutes from our warehouse on the AP-7. We deliver to your set or hotel and collect after wrap. For sunrise shoots we drop the gear the evening before.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 45 minutes from Calpe" },
          links: otherLocations("calpe", "en"),
        },
        faq: {
          title: "FAQ",
          items: [
            {
              q: "How do we get permission to film at La Muralla Roja?",
              a: "It is agreed with the residents' association through the company that manages the building. They have their own rates and filming happens in the common areas, not inside the flats.",
            },
            {
              q: "Can we film on the Peñón de Ifach?",
              a: "It is a natural park, so you need the park's authorisation as well as the town council's. Plan a light, battery-powered package.",
            },
          ],
        },
      },
    },
  },

  // ───────────────────────────── JÁVEA ─────────────────────────────
  javea: {
    es: {
      meta: {
        title: "Alquiler de Iluminación para Rodajes en Jávea",
        description:
          "Alquiler de iluminación para rodajes de publicidad en villas y playas de Jávea (Xàbia). Entrega en set desde Alicante y recogida al terminar.",
      },
      content: {
        hero: {
          kicker: "Jávea · Xàbia",
          title: "Alquiler de iluminación para rodajes en Jávea",
          text: "Hemos rodado publicidad en muchas casas y playas de Jávea. Llevamos la luz y el grip hasta la localización.",
          ...CTA_ES,
        },
        intro: {
          title: "Lo que hacemos en Jávea",
          paragraphs: [
            "En Jávea trabajamos siempre en publicidad, sobre todo en villas que se alquilan como localización y en muchas de sus playas.",
            "Es la más lejana de las cuatro, a una hora del almacén, así que solemos entregar la víspera o a primera hora y dejar el material en la casa durante el rodaje.",
          ],
        },
        useCases: {
          title: "Dónde se rueda",
          items: [
            {
              title: "Villas",
              text: "Casas con piscina y grandes ventanales sobre el mar. Potencia para equilibrar la ventana y telas para la terraza.",
            },
            {
              title: "Playas y calas",
              text: "El Arenal, la Granadella, el Portitxol. En las calas se baja a pie y no hay enchufe: material a batería.",
            },
            {
              title: "Cabos",
              text: "Cabo de la Nao y Cabo de San Antonio, con el horizonte abierto al este para el amanecer.",
            },
          ],
        },
        coverage: {
          title: "Entrega y recogida",
          text: "Jávea está a una hora del almacén por la AP-7. Entregamos en la villa, el hotel o la oficina de producción, normalmente la víspera, y recogemos al terminar.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a una hora de Jávea" },
          links: otherLocations("javea", "es"),
        },
        faq: {
          title: "Preguntas frecuentes",
          items: [
            {
              q: "¿Quién tramita los permisos de rodaje en Jávea?",
              a: "La Xàbia Film Office, del Ayuntamiento, gestiona los rodajes en la vía pública. En calas y zonas protegidas puede hacer falta además autorización de Costas o de Medio Ambiente.",
            },
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film & Photo Lighting Rental in Jávea",
        description:
          "Lighting rental for commercial shoots in the villas and beaches of Jávea (Xàbia). Delivered to set from Alicante and collected after wrap.",
      },
      content: {
        hero: {
          kicker: "Jávea · Xàbia · Spain",
          title: "Lighting rental for shoots in Jávea",
          text: "We have shot commercials in many of Jávea's houses and beaches. We bring the lights and grip to your location.",
          ...CTA_EN,
        },
        intro: {
          title: "Our work in Jávea",
          paragraphs: [
            "In Jávea we always work on commercials, mostly in villas rented as locations and on many of its beaches.",
            "It is the furthest of the four, an hour from our warehouse, so we usually deliver the evening before or first thing and leave the gear at the house for the shoot.",
          ],
        },
        useCases: {
          title: "Where crews shoot",
          items: [
            {
              title: "Villas",
              text: "Houses with pools and big windows over the sea. Output to balance the window and fabric for the terrace.",
            },
            {
              title: "Beaches & coves",
              text: "El Arenal, La Granadella, Portitxol. Coves are reached on foot with no mains power: battery-powered gear.",
            },
            {
              title: "Capes",
              text: "Cabo de la Nao and Cabo de San Antonio, with an open eastern horizon for sunrise.",
            },
          ],
        },
        coverage: {
          title: "Delivery and pick-up",
          text: "Jávea is an hour from our warehouse on the AP-7. We deliver to the villa, hotel or production office, usually the evening before, and collect after wrap.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, an hour from Jávea" },
          links: otherLocations("javea", "en"),
        },
        faq: {
          title: "FAQ",
          items: [
            {
              q: "Who handles filming permits in Jávea?",
              a: "The Xàbia Film Office, part of the town council, handles filming in public spaces. Coves and protected areas may also need coastal or environmental authorisation.",
            },
          ],
        },
      },
    },
  },
};

export function getLocationPage(slug: LocationSlug, lang: Language): LocalizedPage {
  return PAGES[slug][lang];
}
