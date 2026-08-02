import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Hind Footwear | B2B Wholesale Footwear Solutions",
    template: "%s | Hind Footwear Wholesale",
  },
  description:
    "Leading B2B footwear wholesaler offering high-quality bulk shoes, sneakers, boots, and formal footwear at competitive prices.",
  keywords: [
    "footwear wholesale",
    "bulk shoes",
    "B2B shoe supplier",
    "wholesale sneakers",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://Hind Footwear-wholesale.com",
    siteName: "Hind Footwear Wholesale",
    title: "Hind Footwear | Premium B2B Wholesale Footwear",
    description:
      "Bulk order premium footwear direct from verified manufacturers.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.className} flex flex-col min-h-screen bg-slate-50 text-slate-900 antialiased`}
      >
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
