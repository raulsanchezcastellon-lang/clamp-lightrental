import { revalidatePath } from "next/cache";

/**
 * Las páginas públicas se guardan en caché (ISR). Al crear, editar o borrar
 * productos o categorías en el admin, se invalidan todas para que el cambio
 * se vea en la siguiente visita sin esperar a los 10 minutos.
 */
export function revalidatePublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/(es)", "layout");
  revalidatePath("/(en)", "layout");
  revalidatePath("/sitemap.xml");
}
