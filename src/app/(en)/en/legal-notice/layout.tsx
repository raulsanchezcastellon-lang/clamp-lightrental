import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = createPageMetadata({
  title: "Legal Notice",
  description: "Legal notice and ownership details for the CLAMP Light Rental website.",
  path: "/aviso-legal",
  lang: "en",
});

export default function LegalNoticeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
