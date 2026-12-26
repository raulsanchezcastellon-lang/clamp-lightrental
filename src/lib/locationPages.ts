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

const CREW_FAQ_ES = {
  q: "¿Podéis venir con gaffer, eléctricos o asistentes de foto?",
  a: "Sí. Te conectamos con gaffers, eléctricos y asistentes de foto de la zona que conocen nuestro equipo, para montar y desmontar con un equipo pequeño y sin sorpresas el día del rodaje.",
};

const CREW_FAQ_EN = {
  q: "Can you supply a gaffer, electricians or photo assistants?",
  a: "Yes. We can add local, English-speaking gaffers, electricians and photo assistants who know our equipment, so a travelling DoP or photographer can work with a small lighting team.",
};

const PAGES: Record<LocationSlug, Record<Language, LocalizedPage>> = {
  // ───────────────────────────── BENIDORM ─────────────────────────────
  benidorm: {
    es: {
      meta: {
        title: "Alquiler de Iluminación para Rodajes en Benidorm",
        description:
          "Alquiler de iluminación LED, grip y energía para rodajes de publicidad, cine y foto en Benidorm. Entrega en set, recogida y técnicos.",
      },
      content: {
        hero: {
          kicker: "Benidorm · Costa Blanca",
          title: "Alquiler de iluminación para rodajes en Benidorm",
          text: "Benidorm es uno de los platós naturales más solicitados de la costa: rascacielos frente al mar, dos playas urbanas y luz casi todo el año. Llevamos focos LED, grip y energía a tu set desde Alicante, a media hora, y lo recogemos al terminar.",
          ...CTA_ES,
        },
        intro: {
          title: "Rodar en Benidorm",
          paragraphs: [
            "En Benidorm se ruedan cada año anuncios, series, largometrajes y sesiones de foto, muchos de ellos de productoras extranjeras. La ciudad tiene su propia Film Office municipal, que tramita los permisos para rodar en la vía pública y en espacios municipales.",
            "CLAMP tiene su almacén en San Juan de Alicante, a unos 35 km. Eso permite entregar el material el mismo día, reponer una unidad si hace falta y adaptar las recogidas a jornadas largas o rodajes de noche.",
          ],
        },
        useCases: {
          title: "Dónde se rueda en Benidorm",
          items: [
            {
              title: "Skyline y paseos",
              text: "Los paseos de Levante y Poniente y el perfil de torres son el plano que todo el mundo reconoce. De noche, paneles y tubos a batería permiten iluminar sin cables cruzando el paseo.",
            },
            {
              title: "Hoteles y apartamentos",
              text: "Interiores en altura con ventanales al mar: hace falta controlar la luz de día con telas y banderas y llevar potencia suficiente para equilibrar la ventana.",
            },
            {
              title: "Playas y calas",
              text: "Arena, viento y sol duro. Marcos con difusión de 6×6 a 12×12, sacos de lastre y estaciones de energía para trabajar lejos de un enchufe.",
            },
            {
              title: "Casco antiguo y Mirador",
              text: "Calles estrechas alrededor del Balcón del Mediterráneo, donde solo entra material compacto en carro.",
            },
          ],
        },
        gear: {
          eyebrow: "Material habitual",
          title: "Lo que más se pide para rodar en Benidorm",
          items: [
            "Focos LED de alta potencia (Aputure Storm) para equilibrar ventanales",
            "Tubos y paneles a batería para el paseo de noche",
            "Marcos y telas de difusión para playa (6×6, 8×8, 12×12)",
            "Banderas, floppies y sacos de lastre para el viento",
            "Estaciones de energía EcoFlow y baterías V-lock",
            "Carros de producción para mover el material por el paseo",
          ],
          cta: "Ver catálogo completo",
        },
        coverage: {
          title: "Entrega en tu set de Benidorm",
          text: "Desde nuestro almacén en San Juan de Alicante llegamos a Benidorm en unos 30 minutos por la AP-7. Entregamos en el set, el hotel o la oficina de producción y recogemos después del rodaje, también en jornadas nocturnas. Cuéntanos la dirección y el horario de citación al pedir presupuesto.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a media hora de Benidorm" },
          links: otherLocations("benidorm", "es"),
        },
        faq: {
          title: "Preguntas frecuentes sobre rodar en Benidorm",
          items: [
            {
              q: "¿Quién da los permisos de rodaje en Benidorm?",
              a: "La Benidorm Film Office, del Ayuntamiento, tramita los rodajes en la vía pública y en espacios municipales. Los cortes de tráfico y las cartas a vecinos se piden con al menos cinco días de antelación, y te pedirán el seguro de responsabilidad civil de la producción.",
            },
            {
              q: "¿Podéis entregar el material el mismo día?",
              a: "Normalmente sí, al estar a media hora. Para rodajes de varios días podemos dejar el material en la oficina de producción o en el hotel y recogerlo al final.",
            },
            {
              q: "¿Tenéis energía para rodar en la playa o en el paseo sin generador?",
              a: "Sí. Trabajamos con estaciones de energía EcoFlow y baterías V-lock, suficientes para alimentar focos LED durante la jornada sin depender de un punto de luz.",
            },
            CREW_FAQ_ES,
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film Lighting Rental in Benidorm",
        description:
          "Shooting in Benidorm? Rent LED lighting, grip and power for commercials, film and photo, delivered to set and collected after wrap.",
      },
      content: {
        hero: {
          kicker: "Benidorm · Costa Blanca · Spain",
          title: "Film lighting rental in Benidorm",
          text: "Benidorm is one of the most requested locations on the Spanish coast: a high-rise skyline on the sea, two city beaches and usable light almost all year. We bring LED lights, grip and power to your set from Alicante, half an hour away, and collect them after wrap.",
          ...CTA_EN,
        },
        intro: {
          title: "Shooting in Benidorm",
          paragraphs: [
            "Commercials, series, feature films and photo shoots come to Benidorm every year, many of them from abroad. The city runs its own municipal Film Office, which handles permits for filming in public spaces and on council property.",
            "Our warehouse is in San Juan de Alicante, about 35 km away. That means same-day delivery, quick replacement of a unit if you need one, and pick-ups planned around long days or night shoots. Quotes, emails and on-set communication can all be in English.",
          ],
        },
        useCases: {
          title: "Where productions shoot in Benidorm",
          items: [
            {
              title: "Skyline & promenades",
              text: "The Levante and Poniente promenades and the tower skyline are the shot everyone recognises. At night, battery-powered panels and tubes light the promenade without cables across it.",
            },
            {
              title: "Hotels & apartments",
              text: "High-floor interiors with sea-facing windows: you need fabric and flags to control daylight and enough output to balance the window.",
            },
            {
              title: "Beaches & coves",
              text: "Sand, wind and hard sun. Diffusion frames from 6×6 to 12×12, sandbags and power stations to work far from a socket.",
            },
            {
              title: "Old town & viewpoint",
              text: "Narrow streets around the Balcón del Mediterráneo, where only compact kit on a cart gets through.",
            },
          ],
        },
        gear: {
          eyebrow: "Typical package",
          title: "What crews usually rent for Benidorm",
          items: [
            "High-output LED fixtures (Aputure Storm) to balance windows",
            "Battery-powered tubes and panels for night exteriors",
            "Diffusion frames and fabrics for the beach (6×6, 8×8, 12×12)",
            "Flags, floppies and sandbags for windy days",
            "EcoFlow power stations and V-lock batteries",
            "Production carts to move gear along the promenade",
          ],
          cta: "View full catalog",
        },
        coverage: {
          title: "Delivered to your Benidorm set",
          text: "From our warehouse in San Juan de Alicante we reach Benidorm in about 30 minutes on the AP-7. We deliver to your set, hotel or production office and collect after wrap, night shoots included. Send us the address and call times with your quote request.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 30 minutes from Benidorm" },
          links: otherLocations("benidorm", "en"),
        },
        faq: {
          title: "FAQ: shooting in Benidorm",
          items: [
            {
              q: "Who issues filming permits in Benidorm?",
              a: "The Benidorm Film Office, part of the city council, handles filming in public spaces and on council property. Road closures and letters to residents need at least five days' notice, and the production's liability insurance is required before filming.",
            },
            {
              q: "Can you deliver on the same day?",
              a: "Usually yes, as we are half an hour away. For multi-day shoots we can drop the gear at your production office or hotel and collect it at the end.",
            },
            {
              q: "Can we power lights on the beach or promenade without a generator?",
              a: "Yes. We rent EcoFlow power stations and V-lock batteries with enough capacity to run LED fixtures through the day without a mains supply.",
            },
            CREW_FAQ_EN,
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
          "Alquiler de iluminación y grip para rodajes de publicidad, cine y fotografía en Altea: casco antiguo, villas y costa. Entrega en set.",
      },
      content: {
        hero: {
          kicker: "Altea · Costa Blanca",
          title: "Alquiler de iluminación para rodajes en Altea",
          text: "Casas blancas, la cúpula azul de su iglesia y villas con vistas al mar. Altea es una localización habitual para publicidad, moda y foto, y te llevamos la iluminación y el grip hasta el set.",
          ...CTA_ES,
        },
        intro: {
          title: "Rodar en Altea",
          paragraphs: [
            "Altea combina un casco antiguo muy fotogénico con una costa de cantos rodados y urbanizaciones de villas en la ladera. Es una localización frecuente para anuncios, catálogos de moda y sesiones editoriales, y para casas de rodaje en alquiler.",
            "El casco antiguo tiene calles empinadas y estrechas donde no entran vehículos grandes, así que preparamos paquetes compactos y a batería que se puedan subir a mano o en carro.",
          ],
        },
        useCases: {
          title: "Dónde se rueda en Altea",
          items: [
            {
              title: "Casco antiguo",
              text: "Calles blancas, escaleras y la plaza de la iglesia. Luz rebotada en fachadas encaladas: con banderas y telas se controla mejor que con más potencia.",
            },
            {
              title: "Villas con vistas",
              text: "Casas en la ladera con piscina y terraza al mar, muy pedidas para publicidad y foto. Interiores luminosos que hay que equilibrar con la ventana.",
            },
            {
              title: "Paseo y playas",
              text: "El paseo marítimo y las playas de cantos rodados, con el puerto deportivo cerca. Marcos de difusión y lastre para el viento.",
            },
            {
              title: "Sierra y alrededores",
              text: "Caminos hacia la Sierra de Bernia y el Mascarat, para exteriores de paisaje donde solo llega material a batería.",
            },
          ],
        },
        gear: {
          eyebrow: "Material habitual",
          title: "Lo que más se pide para rodar en Altea",
          items: [
            "Paneles y focos LED compactos a batería",
            "Tubos RGB para escenas nocturnas en el casco antiguo",
            "Marcos de difusión y telas para terrazas y playa",
            "Banderas, floppies y sacos de lastre",
            "Estaciones de energía EcoFlow y baterías V-lock",
            "Carros plegables para subir el material por las cuestas",
          ],
          cta: "Ver catálogo completo",
        },
        coverage: {
          title: "Entrega en tu set de Altea",
          text: "Altea está a unos 45 km de nuestro almacén en San Juan de Alicante, unos 40 minutos por la AP-7. Entregamos en la villa, el hotel o el punto más cercano al set y recogemos al terminar. Para el casco antiguo, indícanos dónde puede parar la furgoneta.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a 40 minutos de Altea" },
          links: otherLocations("altea", "es"),
        },
        faq: {
          title: "Preguntas frecuentes sobre rodar en Altea",
          items: [
            {
              q: "¿Podéis llevar el material al casco antiguo?",
              a: "Sí. Dejamos el material en el punto de acceso más cercano y, si lo necesitas, preparamos un paquete compacto y a batería que se pueda subir en carro por las calles del casco antiguo.",
            },
            {
              q: "¿Qué permisos necesito para rodar en la calle?",
              a: "Los rodajes en la vía pública se solicitan al Ayuntamiento de Altea. Si ruedas en una villa privada, basta con el acuerdo con la propiedad, salvo que ocupes la calle con vehículos o material.",
            },
            {
              q: "¿Tenéis material para una sesión de foto de moda en una villa?",
              a: "Sí. Luz continua de alta potencia, modificadores, marcos de difusión y banderas para controlar el sol en terrazas y piscinas.",
            },
            CREW_FAQ_ES,
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film & Photo Lighting Rental in Altea",
        description:
          "Shooting in Altea? Rent lighting and grip for commercials, film and photo in the old town, hillside villas and coast, delivered to set.",
      },
      content: {
        hero: {
          kicker: "Altea · Costa Blanca · Spain",
          title: "Film and photo lighting rental in Altea",
          text: "Whitewashed streets, the blue-domed church and hillside villas over the sea. Altea is a regular location for commercials, fashion and photo shoots, and we bring the lighting and grip to your set.",
          ...CTA_EN,
        },
        intro: {
          title: "Shooting in Altea",
          paragraphs: [
            "Altea combines a highly photogenic old town with a pebble-beach coastline and villa estates on the hillside. It is a regular choice for commercials, fashion catalogues and editorial shoots, and for location houses.",
            "The old town has steep, narrow streets where large vehicles cannot get in, so we prepare compact, battery-powered packages that can be carried up by hand or on a cart. Quotes and on-set communication can all be in English.",
          ],
        },
        useCases: {
          title: "Where productions shoot in Altea",
          items: [
            {
              title: "Old town",
              text: "White streets, stairways and the church square. Light bounces off whitewashed walls, so flags and fabric do more than extra output.",
            },
            {
              title: "Villas with a view",
              text: "Hillside houses with pools and sea-facing terraces, popular for commercials and photo. Bright interiors that need balancing against the window.",
            },
            {
              title: "Seafront & beaches",
              text: "The promenade and pebble beaches, with the marina nearby. Diffusion frames and sandbags for the wind.",
            },
            {
              title: "Hills & surroundings",
              text: "Roads towards the Sierra de Bernia and Mascarat for landscape exteriors where only battery-powered kit gets through.",
            },
          ],
        },
        gear: {
          eyebrow: "Typical package",
          title: "What crews usually rent for Altea",
          items: [
            "Compact battery-powered LED panels and fixtures",
            "RGB tubes for night scenes in the old town",
            "Diffusion frames and fabrics for terraces and beaches",
            "Flags, floppies and sandbags",
            "EcoFlow power stations and V-lock batteries",
            "Folding carts to get gear up the hills",
          ],
          cta: "View full catalog",
        },
        coverage: {
          title: "Delivered to your Altea set",
          text: "Altea is about 45 km from our warehouse in San Juan de Alicante, around 40 minutes on the AP-7. We deliver to the villa, hotel or nearest drop-off point and collect after wrap. For the old town, tell us where the van can stop.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 40 minutes from Altea" },
          links: otherLocations("altea", "en"),
        },
        faq: {
          title: "FAQ: shooting in Altea",
          items: [
            {
              q: "Can you get the gear into the old town?",
              a: "Yes. We drop the gear at the nearest access point and, if needed, prepare a compact battery-powered package that can be wheeled up the old-town streets on a cart.",
            },
            {
              q: "What permits do we need to film on the street?",
              a: "Filming in public spaces is requested from Altea town council. In a private villa, the owner's agreement is enough, unless vehicles or gear occupy the street.",
            },
            {
              q: "Do you have gear for a fashion shoot in a villa?",
              a: "Yes. High-output continuous light, modifiers, diffusion frames and flags to control the sun on terraces and by the pool.",
            },
            CREW_FAQ_EN,
          ],
        },
      },
    },
  },

  // ───────────────────────────── CALPE ─────────────────────────────
  calpe: {
    es: {
      meta: {
        title: "Alquiler de Iluminación para Rodajes en Calpe",
        description:
          "Alquiler de iluminación LED y grip para rodajes de publicidad, cine y foto en Calpe: Peñón de Ifach, Las Salinas y la costa. Entrega en set.",
      },
      content: {
        hero: {
          kicker: "Calpe · Costa Blanca",
          title: "Alquiler de iluminación para rodajes en Calpe",
          text: "El Peñón de Ifach, Las Salinas, playas abiertas y arquitectura que se ha vuelto icónica en publicidad y moda. Te llevamos focos LED, grip y energía a tu set en Calpe y los recogemos al terminar.",
          ...CTA_ES,
        },
        intro: {
          title: "Rodar en Calpe",
          paragraphs: [
            "Calpe (Calp) reúne en pocos kilómetros localizaciones muy distintas: el Peñón de Ifach sobre el mar, Las Salinas con sus flamencos, playas largas como el Arenal-Bol y la Fossa, y edificios de arquitectura muy reconocible en la costa de la Manzanera.",
            "Es una localización frecuente para spots, campañas de moda y sesiones de foto. Desde Alicante llegamos en unos 45 minutos, con margen para entregar el mismo día de rodaje.",
          ],
        },
        useCases: {
          title: "Dónde se rueda en Calpe",
          items: [
            {
              title: "Peñón de Ifach",
              text: "Parque natural: el rodaje necesita autorización y no siempre se puede usar todo el material. Paquetes ligeros y a batería, sin generadores.",
            },
            {
              title: "Arquitectura de la Manzanera",
              text: "Edificios residenciales de colores muy reconocibles en moda y publicidad. Son propiedad privada: el acceso se gestiona con la comunidad.",
            },
            {
              title: "Playas y paseo",
              text: "Arenal-Bol, la Fossa y el paseo marítimo. Marcos grandes de difusión, lastre y banderas para trabajar con sol y viento.",
            },
            {
              title: "Las Salinas",
              text: "Lámina de agua en mitad del pueblo, con luz muy limpia al amanecer y al atardecer. Material ligero y a batería.",
            },
          ],
        },
        gear: {
          eyebrow: "Material habitual",
          title: "Lo que más se pide para rodar en Calpe",
          items: [
            "Focos LED de alta potencia para rellenar a pleno sol",
            "Marcos y telas de difusión de 8×8 y 12×12",
            "Banderas, floppies y sacos de lastre",
            "Estaciones de energía EcoFlow para zonas sin enchufe",
            "Baterías V-lock para paneles y tubos",
            "Pértigas y brazos para trabajar con equipo reducido",
          ],
          cta: "Ver catálogo completo",
        },
        coverage: {
          title: "Entrega en tu set de Calpe",
          text: "Calpe está a unos 60 km de nuestro almacén en San Juan de Alicante, unos 45 minutos por la AP-7. Entregamos en el set, el hotel o la oficina de producción y recogemos después del rodaje. Para rodajes al amanecer podemos dejar el material la tarde anterior.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a 45 minutos de Calpe" },
          links: otherLocations("calpe", "es"),
        },
        faq: {
          title: "Preguntas frecuentes sobre rodar en Calpe",
          items: [
            {
              q: "¿Se puede rodar en el Peñón de Ifach?",
              a: "Es un parque natural, así que el rodaje necesita autorización del propio parque además del Ayuntamiento. Suelen limitar los vehículos y el material pesado, por eso conviene planificar un paquete ligero y a batería.",
            },
            {
              q: "¿Podéis entregar la tarde anterior para un rodaje al amanecer?",
              a: "Sí. Dejamos el material la víspera en el hotel o la oficina de producción para que el equipo pueda montar con la primera luz.",
            },
            {
              q: "¿Qué material recomendáis para rodar en la playa con sol fuerte?",
              a: "Marcos de difusión grandes (8×8 o 12×12) para suavizar el sol, banderas para cortar, sacos de lastre para el viento y algún foco LED potente para rellenar.",
            },
            CREW_FAQ_ES,
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film Lighting Rental in Calpe",
        description:
          "Shooting in Calpe? Rent LED lighting and grip for commercials, film and photo near the Peñón de Ifach and the coast, delivered to set.",
      },
      content: {
        hero: {
          kicker: "Calpe · Costa Blanca · Spain",
          title: "Film lighting rental in Calpe",
          text: "The Peñón de Ifach, the salt lake, open beaches and architecture that has become iconic in fashion and advertising. We bring LED lights, grip and power to your Calpe set and collect them after wrap.",
          ...CTA_EN,
        },
        intro: {
          title: "Shooting in Calpe",
          paragraphs: [
            "Calpe (Calp) packs very different locations into a few kilometres: the Peñón de Ifach rising from the sea, the Las Salinas salt lake with its flamingos, long beaches such as Arenal-Bol and La Fossa, and some of the most recognisable buildings on the coast in La Manzanera.",
            "It is a regular location for commercials, fashion campaigns and photo shoots. From Alicante we get there in about 45 minutes, so same-day delivery is usually possible. Quotes and on-set communication can all be in English.",
          ],
        },
        useCases: {
          title: "Where productions shoot in Calpe",
          items: [
            {
              title: "Peñón de Ifach",
              text: "A natural park: filming needs authorisation and not all equipment is allowed. Light, battery-powered packages, no generators.",
            },
            {
              title: "La Manzanera architecture",
              text: "Colourful residential buildings well known in fashion and advertising. They are private property: access is arranged with the residents' association.",
            },
            {
              title: "Beaches & promenade",
              text: "Arenal-Bol, La Fossa and the seafront. Large diffusion frames, sandbags and flags to work with sun and wind.",
            },
            {
              title: "Las Salinas",
              text: "A salt lake in the middle of town, with very clean light at sunrise and sunset. Light, battery-powered kit.",
            },
          ],
        },
        gear: {
          eyebrow: "Typical package",
          title: "What crews usually rent for Calpe",
          items: [
            "High-output LED fixtures to fill in full sun",
            "8×8 and 12×12 diffusion frames and fabrics",
            "Flags, floppies and sandbags",
            "EcoFlow power stations for locations without mains",
            "V-lock batteries for panels and tubes",
            "Booms and arms for small crews",
          ],
          cta: "View full catalog",
        },
        coverage: {
          title: "Delivered to your Calpe set",
          text: "Calpe is about 60 km from our warehouse in San Juan de Alicante, around 45 minutes on the AP-7. We deliver to your set, hotel or production office and collect after wrap. For sunrise shoots we can drop the gear the evening before.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, 45 minutes from Calpe" },
          links: otherLocations("calpe", "en"),
        },
        faq: {
          title: "FAQ: shooting in Calpe",
          items: [
            {
              q: "Can we film on the Peñón de Ifach?",
              a: "It is a natural park, so filming needs authorisation from the park as well as the town council. Vehicles and heavy equipment are usually restricted, so plan a light, battery-powered package.",
            },
            {
              q: "Can you deliver the evening before a sunrise shoot?",
              a: "Yes. We drop the gear at your hotel or production office the day before so the crew can set up at first light.",
            },
            {
              q: "What do you recommend for a beach shoot in hard sun?",
              a: "Large diffusion frames (8×8 or 12×12) to soften the sun, flags to cut, sandbags for the wind and a powerful LED fixture for fill.",
            },
            CREW_FAQ_EN,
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
          "Alquiler de iluminación y grip para rodajes de publicidad, cine y foto en Jávea (Xàbia): villas, calas y cabos. Entrega en set y recogida.",
      },
      content: {
        hero: {
          kicker: "Jávea · Xàbia · Costa Blanca",
          title: "Alquiler de iluminación para rodajes en Jávea",
          text: "Villas sobre los acantilados, calas de agua transparente y el Montgó de fondo. Jávea es una de las localizaciones favoritas de la publicidad y la foto en la Costa Blanca, y te llevamos el material hasta el set.",
          ...CTA_ES,
        },
        intro: {
          title: "Rodar en Jávea",
          paragraphs: [
            "Jávea (Xàbia) tiene una de las costas más variadas de la provincia: el Cabo de la Nao, el Cabo de San Antonio, calas como la Granadella o el Portitxol y una gran oferta de villas con vistas al mar que se alquilan para rodajes. El Ayuntamiento tiene su propia Film Office para tramitar los permisos.",
            "Es la más lejana de las cuatro desde Alicante, así que solemos entregar el día anterior o a primera hora y planificar las recogidas con margen. Para rodajes largos, el material puede quedarse en la villa o en la oficina de producción.",
          ],
        },
        useCases: {
          title: "Dónde se rueda en Jávea",
          items: [
            {
              title: "Villas en los cabos",
              text: "Casas de diseño con piscina sobre el mar, muy pedidas para publicidad, moda y foto de producto. Grandes ventanales que hay que equilibrar.",
            },
            {
              title: "Calas y acantilados",
              text: "La Granadella, el Portitxol o la Cala Blanca: accesos a pie y sin enchufe. Material ligero, a batería y fácil de bajar.",
            },
            {
              title: "Cabos y miradores",
              text: "El Cabo de la Nao y el Cabo de San Antonio, con faro y horizonte abierto. Luz de amanecer sobre el mar.",
            },
            {
              title: "Arenal y casco histórico",
              text: "La playa del Arenal, el puerto y el casco antiguo de piedra tosca, para exteriores urbanos y escenas de noche.",
            },
          ],
        },
        gear: {
          eyebrow: "Material habitual",
          title: "Lo que más se pide para rodar en Jávea",
          items: [
            "Focos LED de alta potencia para interiores de villa",
            "Paneles y tubos a batería para calas y exteriores de noche",
            "Marcos y telas de difusión para terrazas y piscinas",
            "Banderas, floppies y sacos de lastre",
            "Estaciones de energía EcoFlow y baterías V-lock",
            "Carros de producción para mover el material por la villa",
          ],
          cta: "Ver catálogo completo",
        },
        coverage: {
          title: "Entrega en tu set de Jávea",
          text: "Jávea está a unos 85 km de nuestro almacén en San Juan de Alicante, alrededor de una hora por la AP-7. Entregamos en la villa, el hotel o la oficina de producción, normalmente la víspera o a primera hora, y recogemos al terminar el rodaje.",
          image: { src: "/warehouse2.png", alt: "Almacén de CLAMP en Alicante, a una hora de Jávea" },
          links: otherLocations("javea", "es"),
        },
        faq: {
          title: "Preguntas frecuentes sobre rodar en Jávea",
          items: [
            {
              q: "¿Quién tramita los permisos de rodaje en Jávea?",
              a: "La Xàbia Film Office, del Ayuntamiento, gestiona los rodajes en la vía pública y en espacios municipales. Para calas y zonas protegidas puede hacer falta además una autorización de Costas o de Medio Ambiente.",
            },
            {
              q: "¿Entregáis el día anterior?",
              a: "Sí, es lo habitual en Jávea por la distancia. Dejamos el material en la villa o el hotel la víspera y lo recogemos al terminar.",
            },
            {
              q: "¿Qué material lleváis para rodar en una cala sin acceso de vehículo?",
              a: "Paneles y tubos LED a batería, baterías V-lock, telas y banderas ligeras: un paquete que el equipo pueda bajar a pie.",
            },
            CREW_FAQ_ES,
          ],
        },
      },
    },
    en: {
      meta: {
        title: "Film & Photo Lighting Rental in Jávea",
        description:
          "Shooting in Jávea (Xàbia)? Rent lighting and grip for commercials, film and photo in cliff-top villas and coves, delivered to set.",
      },
      content: {
        hero: {
          kicker: "Jávea · Xàbia · Costa Blanca · Spain",
          title: "Film and photo lighting rental in Jávea",
          text: "Cliff-top villas, clear-water coves and the Montgó behind it all. Jávea is one of the favourite locations for commercials and photo shoots on the Costa Blanca, and we bring the lighting to your set.",
          ...CTA_EN,
        },
        intro: {
          title: "Shooting in Jávea",
          paragraphs: [
            "Jávea (Xàbia) has one of the most varied coastlines in the province: Cabo de la Nao, Cabo de San Antonio, coves such as La Granadella and Portitxol, and plenty of sea-view villas rented out as shooting locations. The town council runs its own Film Office for permits.",
            "It is the furthest of the four from Alicante, so we usually deliver the day before or first thing in the morning and plan collections with room to spare. On longer shoots the gear can stay at the villa or production office. Quotes and on-set communication can all be in English.",
          ],
        },
        useCases: {
          title: "Where productions shoot in Jávea",
          items: [
            {
              title: "Cliff-top villas",
              text: "Design houses with pools above the sea, popular for commercials, fashion and product photography. Big windows that need balancing.",
            },
            {
              title: "Coves & cliffs",
              text: "La Granadella, Portitxol or Cala Blanca: access on foot and no mains power. Light, battery-powered gear that is easy to carry down.",
            },
            {
              title: "Capes & viewpoints",
              text: "Cabo de la Nao and Cabo de San Antonio, with lighthouse and open horizon. Sunrise light over the sea.",
            },
            {
              title: "Arenal & old town",
              text: "Arenal beach, the port and the sandstone old town, for urban exteriors and night scenes.",
            },
          ],
        },
        gear: {
          eyebrow: "Typical package",
          title: "What crews usually rent for Jávea",
          items: [
            "High-output LED fixtures for villa interiors",
            "Battery-powered panels and tubes for coves and night exteriors",
            "Diffusion frames and fabrics for terraces and pools",
            "Flags, floppies and sandbags",
            "EcoFlow power stations and V-lock batteries",
            "Production carts to move gear around the villa",
          ],
          cta: "View full catalog",
        },
        coverage: {
          title: "Delivered to your Jávea set",
          text: "Jávea is about 85 km from our warehouse in San Juan de Alicante, around an hour on the AP-7. We deliver to the villa, hotel or production office, usually the evening before or first thing, and collect after wrap.",
          image: { src: "/warehouse2.png", alt: "CLAMP lighting rental warehouse in Alicante, an hour from Jávea" },
          links: otherLocations("javea", "en"),
        },
        faq: {
          title: "FAQ: shooting in Jávea",
          items: [
            {
              q: "Who handles filming permits in Jávea?",
              a: "The Xàbia Film Office, part of the town council, handles filming in public spaces and on council property. Coves and protected areas may also need authorisation from the coastal or environmental authorities.",
            },
            {
              q: "Do you deliver the day before?",
              a: "Yes, that is usual for Jávea given the distance. We drop the gear at the villa or hotel the evening before and collect it after wrap.",
            },
            {
              q: "What do you bring for a cove with no vehicle access?",
              a: "Battery-powered LED panels and tubes, V-lock batteries, light fabrics and flags: a package the crew can carry down on foot.",
            },
            CREW_FAQ_EN,
          ],
        },
      },
    },
  },
};

export function getLocationPage(slug: LocationSlug, lang: Language): LocalizedPage {
  return PAGES[slug][lang];
}
