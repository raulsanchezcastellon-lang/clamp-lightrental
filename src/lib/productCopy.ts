import type { Language } from "@/lib/i18n";

/**
 * Textos propios de los focos principales (ES/EN), por slug de producto.
 * - `meta`: descripción para Google (≤155 caracteres).
 * - `body`: uno o dos párrafos que se muestran en la ficha, bajo las especificaciones.
 * Los datos técnicos salen de las especificaciones verificadas con el fabricante.
 * La base de datos solo tiene una descripción en español; por eso estos textos viven aquí.
 */
type ProductCopy = { meta: string; body: string[] };

const PRODUCT_COPY: Record<string, Record<Language, ProductCopy>> = {
  "aputure-storm-1200x": {
    es: {
      meta: "Alquiler de Aputure Storm 1200x en Alicante: 1.200 W, 2.500–10.000 K con color BLAIR, IP65, montura Bowens. Entrega en set y recogida.",
      body: [
        "El Storm 1200x da 1.200 W, de 2.500 K a 10.000 K, con color BLAIR y CRI/TLCI ≥95. Con el reflector incluido cierra el haz a 45°, suficiente para hacer de sol por una ventana o rebotar en un marco grande en exteriores.",
        "Es IP65, así que aguanta lluvia y polvo en exteriores, y su montura ProLock Bowens admite los modificadores habituales. Lo llevamos al set y lo recogemos al terminar en Alicante, Murcia y Valencia.",
      ],
    },
    en: {
      meta: "Aputure Storm 1200x rental in Alicante, Spain: 1,200 W, 2,500–10,000 K with BLAIR color, IP65, Bowens mount. Delivered to set and collected after wrap.",
      body: [
        "The Storm 1200x puts out 1,200 W, 2,500 K to 10,000 K, with BLAIR color and CRI/TLCI ≥95. With the included reflector it narrows to 45°, enough to push sun through a window or bounce into a large frame outdoors.",
        "It is IP65 rated for rain and dust on exterior days, and the ProLock Bowens mount takes standard modifiers. We deliver it to your set and collect it after wrap anywhere on the Costa Blanca.",
      ],
    },
  },
  "aputure-storm-cs32": {
    es: {
      meta: "Alquiler de Aputure Storm CS32 en Alicante: 2.600 W a todo color, 1.800–20.000 K, CRI 97, IP65. El foco LED más grande del catálogo.",
      body: [
        "El Storm CS32 es el foco más grande del catálogo: 2.600 W a todo color, de 1.800 K a 20.000 K, con CRI 97 y TLCI 98. Pensado para rodajes en los que hace falta mucha luz con control de color, como exteriores de día o grandes rebotes.",
        "Es IP65 y va con caja de control aparte. Por su peso (19,8 kg el cabezal con horquilla) recomendamos un soporte de carga adecuado; podemos llevarlo al set junto con el resto del material.",
      ],
    },
    en: {
      meta: "Aputure Storm CS32 rental in Alicante, Spain: 2,600 W full color, 1,800–20,000 K, CRI 97, IP65. The largest LED fixture in our catalog.",
      body: [
        "The Storm CS32 is the largest fixture in our catalog: 2,600 W full color, 1,800 K to 20,000 K, CRI 97 and TLCI 98. It is built for shoots that need a lot of light with color control, such as daytime exteriors or large bounces.",
        "It is IP65 rated and runs from a separate control box. At 19.8 kg for the head with yoke it needs a proper heavy-duty stand, which we can deliver to set with the rest of your order.",
      ],
    },
  },
  "aputure-storm-700x": {
    es: {
      meta: "Alquiler de Aputure Storm 700x en Alicante: 700 W, 2.500–10.000 K con color BLAIR, IP65, montura Bowens. Con entrega en set y recogida.",
      body: [
        "El Storm 700x da 700 W, de 2.500 K a 10.000 K, con color BLAIR y CRI/TLCI ≥95. Pesa 5,15 kg el cabezal, así que es fácil de mover entre planos y sirve tanto de luz principal en interiores como de contra en exteriores.",
        "Con el reflector incluido cierra a 35°. Es IP65 y usa montura ProLock Bowens.",
      ],
    },
    en: {
      meta: "Aputure Storm 700x rental in Alicante, Spain: 700 W, 2,500–10,000 K with BLAIR color, IP65, Bowens mount. Delivered to set and collected after wrap.",
      body: [
        "The Storm 700x gives 700 W, 2,500 K to 10,000 K, with BLAIR color and CRI/TLCI ≥95. The head weighs 5.15 kg, so it moves quickly between setups and works as a key light indoors or a backlight outdoors.",
        "The included reflector narrows it to 35°. It is IP65 rated with a ProLock Bowens mount.",
      ],
    },
  },
  "aputure-storm-400x": {
    es: {
      meta: "Alquiler de Aputure Storm 400x en Alicante: 400 W de luz blanca 2.500–10.000 K, IP65, batería V-Mount opcional. Entrega en set.",
      body: [
        "El Storm 400x es un foco de luz blanca de 400 W, de 2.500 K a 10.000 K, con CRI/TLCI ≥95. Pesa 3,95 kg con horquilla y admite baterías V-Mount o Gold Mount en la caja de control, así que funciona sin enchufe en localizaciones.",
        "Es IP65 y usa montura ProLock Bowens; con el reflector incluido cierra a 35°.",
      ],
    },
    en: {
      meta: "Aputure Storm 400x rental in Alicante, Spain: 400 W tunable white, 2,500–10,000 K, IP65, runs on V-Mount batteries. Delivered to set.",
      body: [
        "The Storm 400x is a 400 W tunable-white fixture, 2,500 K to 10,000 K, CRI/TLCI ≥95. It weighs 3.95 kg with yoke and takes V-Mount or Gold Mount batteries on the control box, so it runs on location without mains power.",
        "It is IP65 rated with a ProLock Bowens mount; the included reflector narrows it to 35°.",
      ],
    },
  },
  "aputure-ls-600c-pro-ii": {
    es: {
      meta: "Alquiler de Aputure LS 600c Pro II en Alicante: 600 W RGBWW, 2.300–10.000 K, CRI ≥95, montura Bowens. Con entrega en set y recogida.",
      body: [
        "El LS 600c Pro II da 600 W a todo color (RGBWW), de 2.300 K a 10.000 K, con CRI ≥95 y TLCI ≥98. Es un foco muy versátil para publicidad: igual sirve de principal con softbox que para teñir un fondo de color.",
        "Acepta baterías V-Mount o Gold Mount, es IP54 y usa montura Bowens; con el reflector incluido cierra a 45°.",
      ],
    },
    en: {
      meta: "Aputure LS 600c Pro II rental in Alicante, Spain: 600 W RGBWW, 2,300–10,000 K, CRI ≥95, Bowens mount. Delivered to set and collected after wrap.",
      body: [
        "The LS 600c Pro II gives 600 W of full-color RGBWW output, 2,300 K to 10,000 K, CRI ≥95 and TLCI ≥98. It is a versatile fixture for commercials, equally useful as a key through a softbox or to wash a background with color.",
        "It runs on V-Mount or Gold Mount batteries, is IP54 rated and uses a Bowens mount; the included reflector narrows it to 45°.",
      ],
    },
  },
  "aputure-nova-p300c": {
    es: {
      meta: "Alquiler de panel Aputure Nova P300c en Alicante: luz suave a todo color, 2.000–10.000 K, CRI 95+, 120°. Con entrega en set.",
      body: [
        "El Nova P300c es un panel LED de luz suave a todo color, de 2.000 K a 10.000 K, con CRI y TLCI 95+ y modos HSI, RGB, XY y gelatinas. Su apertura de 120° lo hace útil como luz principal suave en entrevistas o de relleno grande.",
        "Funciona a 24–48 V DC con caja de control aparte y se monta en horquilla con receptor baby o junior.",
      ],
    },
    en: {
      meta: "Aputure Nova P300c panel rental in Alicante, Spain: soft full-color light, 2,000–10,000 K, CRI 95+, 120° beam. Delivered to set.",
      body: [
        "The Nova P300c is a soft full-color LED panel, 2,000 K to 10,000 K, CRI and TLCI 95+, with HSI, RGB, XY and gel modes. Its 120° beam makes it a good soft key for interviews or a large fill.",
        "It runs on 24–48 V DC from a separate control box and mounts on a yoke with a baby or junior receiver.",
      ],
    },
  },
  "astera-titan-cage-x8-kit": {
    es: {
      meta: "Alquiler de kit de 8 tubos Astera Titan en Alicante: a todo color, batería de hasta 20 h, IP65 y control inalámbrico incluido.",
      body: [
        "Kit de 8 tubos Astera Titan de 1 m, a todo color (RGB + menta + ámbar), de 1.750 K a 20.000 K y CRI/TLCI ≥96. Cada tubo lleva batería de hasta 20 horas, así que se pueden esconder en plano o colgar sin cables.",
        "El kit va en su maleta de carga e incluye soportes, enganches y la AsteraBox para controlarlos sin cables. Son IP65 con las tapas de carga puestas.",
      ],
    },
    en: {
      meta: "Astera Titan 8-tube kit rental in Alicante, Spain: full color, up to 20 h battery, IP65, wireless control included. Delivered to set.",
      body: [
        "A kit of eight 1 m Astera Titan tubes, full color (RGB + mint + amber), 1,750 K to 20,000 K, CRI/TLCI ≥96. Each tube has a battery of up to 20 hours, so they can be hidden in shot or rigged without cables.",
        "The kit comes in its charging case with stands, holders and the AsteraBox for wireless control. The tubes are IP65 with the charging-port covers on.",
      ],
    },
  },
  "nanlite-pavotube-30xr-2x": {
    es: {
      meta: "Alquiler de 2 tubos Nanlite PavoTube II 30XR en Alicante: RGBWW con 16 píxeles, CRI 97, con batería. Entrega en set y recogida.",
      body: [
        "Pareja de tubos Nanlite PavoTube II 30XR de 1,15 m, a todo color (RGBWW) con 16 píxeles controlables, de 2.700 K a 12.000 K y CRI 97. Los píxeles permiten efectos de luz en movimiento.",
        "Llevan batería integrada (1 h 36 min a máxima potencia), clips y cáncamos para colgarlos, y vienen en su bolsa con los cargadores.",
      ],
    },
    en: {
      meta: "Nanlite PavoTube II 30XR rental (pair) in Alicante, Spain: pixel-controllable RGBWW, CRI 97, built-in battery. Delivered to set.",
      body: [
        "A pair of 1.15 m Nanlite PavoTube II 30XR tubes, full color RGBWW with 16 controllable pixels, 2,700 K to 12,000 K, CRI 97. The pixels allow moving-light effects.",
        "They have a built-in battery (1 h 36 min at full output), clips and eyebolts for rigging, and come in a bag with their chargers.",
      ],
    },
  },
  "amaran-f22c-60x60cm-rgbww": {
    es: {
      meta: "Alquiler de panel flexible Amaran F22c 60×60 en Alicante: RGBWW, CRI ≥95, con softbox y rejilla. Ligero y con batería V-Mount.",
      body: [
        "Panel flexible Amaran F22c de 60×60 cm, a todo color (RGBWW), de 2.500 K a 7.500 K y CRI ≥95. El panel pesa menos de 1 kg, así que se puede colgar de un techo o encajar en espacios pequeños como coches.",
        "Incluye bastidor en X, softbox, difusores y rejilla de 45°, y admite batería V-Mount en la caja de control.",
      ],
    },
    en: {
      meta: "Amaran F22c 60×60 flexible LED panel rental in Alicante, Spain: RGBWW, CRI ≥95, softbox and grid included, V-Mount ready. Delivered to set.",
      body: [
        "A 60×60 cm Amaran F22c flexible panel, full color RGBWW, 2,500 K to 7,500 K, CRI ≥95. The panel weighs under 1 kg, so it can be rigged to a ceiling or fitted into tight spaces such as car interiors.",
        "It comes with an X-frame, softbox, diffusion and a 45° grid, and takes a V-Mount battery on the control box.",
      ],
    },
  },
};

export function getProductCopy(slug: string, lang: Language): ProductCopy | null {
  return PRODUCT_COPY[slug]?.[lang] ?? null;
}
