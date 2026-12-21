import Image from "next/image";

type ProductImageProps = {
  src: string;
  alt: string;
  /** Ancho con el que se muestra la foto (atributo `sizes`), para servir el tamaño justo. */
  sizes: string;
  /** Clases del contenedor (ocupa todo el hueco del padre). */
  className?: string;
  /** Clases de la imagen (por ejemplo, el zoom al pasar el ratón). */
  imageClassName?: string;
  /** Precargar la foto: solo para la foto principal de la ficha. */
  preload?: boolean;
};

/**
 * Foto de producto optimizada: Vercel la sirve redimensionada y en WebP/AVIF
 * en vez del archivo original (algunos PNG pesan 400–500 KB y se ven a ~300 px).
 * Las rutas locales (/uploads, /api/uploads) se optimizan; cualquier otra
 * (URL externa o SVG) se muestra tal cual, como antes.
 */
export default function ProductImage({
  src,
  alt,
  sizes,
  className = "",
  imageClassName = "",
  preload = false,
}: ProductImageProps) {
  const optimizable = src.startsWith("/") && !src.startsWith("//") && !src.includes("?") && !/\.svg$/i.test(src);

  if (!optimizable) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-contain ${className} ${imageClassName}`}
        loading={preload ? "eager" : "lazy"}
      />
    );
  }

  return (
    <span className={`relative block h-full w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-contain ${imageClassName}`}
      />
    </span>
  );
}
