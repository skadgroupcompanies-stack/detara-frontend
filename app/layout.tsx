import type { Metadata } from "next";
import { Cormorant_Garamond, Tenor_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const tenor = Tenor_Sans({ subsets: ["latin"], weight: "400", variable: "--font-tenor" });

export const metadata: Metadata = {
  title: "DETARA | European Diamond Jewellery",
  description: "Certified diamond rings, earrings, necklaces and bracelets.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${tenor.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}