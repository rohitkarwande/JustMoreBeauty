import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { InquiryModal } from "@/components/ui/InquiryModal";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Just More Beauty — Premium B2B Cosmetic Manufacturing",
  description: "India's premium cosmetic manufacturer. We produce salon-grade scrubs, massage creams, shampoos, bath salts, body wash, and 50+ product variants for distributors, salons, and private-label brands.",
  keywords: ["cosmetic manufacturer India", "bulk cosmetics", "private label cosmetics", "salon products manufacturer", "B2B cosmetics"],
  openGraph: {
    title: "Just More Beauty — Premium Cosmetic Manufacturing",
    description: "Bulk orders, private label, and premium formulations for distributors, salons, and beauty brands.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${poppins.variable}`}>
        <ScrollProgress />
        <CustomCursor />
        {children}
        <InquiryModal />
      </body>
    </html>
  );
}
