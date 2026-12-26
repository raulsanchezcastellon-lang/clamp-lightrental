import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = createPageMetadata({
  title: "Cookie Policy",
  description:
    "Cookie policy of CLAMP Light Rental: this site only uses technical cookies and local storage, with no tracking.",
  path: "/cookies",
  lang: "en",
});

export default function CookiePolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
