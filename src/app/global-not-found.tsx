import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

// Con dos layouts raíz ((es) y (en)) Next necesita esta página para las URLs que no existen.
export const metadata: Metadata = {
  title: "404 | CLAMP Light Rental",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="flex min-h-screen items-center justify-center bg-black px-6 text-white">
        <main className="max-w-md text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-white/50">404</p>
          <h1 className="mb-3 text-3xl font-black uppercase">Página no encontrada</h1>
          <p className="mb-8 text-white/60">Page not found</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm font-semibold uppercase tracking-[0.12em]">
            <Link href="/" className="bg-[#FFED00] px-5 py-3 text-black">
              Ir a la portada
            </Link>
            <Link href="/en" className="border border-white/30 px-5 py-3">
              Go to homepage
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
