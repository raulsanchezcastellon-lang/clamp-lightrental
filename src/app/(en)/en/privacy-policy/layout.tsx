import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy of CLAMP Light Rental: why we process personal data, your rights and how to contact us.",
  path: "/privacidad",
  lang: "en",
});

export default function PrivacyPolicyLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
