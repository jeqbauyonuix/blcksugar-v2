import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MenuSection from "@/components/sections/MenuSection";
import PhotoMasks from "@/components/ui/PhotoMasks";
import { canonical, origin, site } from "@/config/site";

const title = "Menu | BLCK SUGAR";
const description =
  "Explore coffee, milk tea, frappes, matcha, sandwiches, salads, pasta and rice meals at BLCK SUGAR in Cabuyao, Laguna.";
const url = canonical ? new URL("/menu", origin) : undefined;

export const metadata: Metadata = {
  title,
  description,
  alternates: url ? { canonical: url } : null,
  openGraph: {
    title,
    description,
    url,
    siteName: site.name,
    type: "website",
    locale: "en_PH",
  },
};

export default function MenuPage() {
  return (
    <div
      id="home"
      className="menu-page relative mx-auto overflow-clip flex min-h-dvh flex-col"
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <PhotoMasks />
      <Header menuPage />
      <main id="main" className="flex-1">
        <MenuSection full />
      </main>
      <Footer />
    </div>
  );
}
