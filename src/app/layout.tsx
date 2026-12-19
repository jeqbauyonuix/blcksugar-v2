import { CartProvider } from "@/components/ui/Cart";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { site, origin, canonical } from "@/config/site";
import "./globals.css";

const dmSans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: origin,
  title: site.title,
  description: site.description,
  alternates: canonical ? { canonical } : undefined,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: canonical,
    locale: "en_PH",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
