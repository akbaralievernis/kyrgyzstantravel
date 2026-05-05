import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import { CustomCursor } from "@/components/ui/Interactions";

const playfair = Playfair_Display({
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  weight: ["200", "300", "400", "500", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "КЫРГЫЗСТАН — Көчмөндүн санарип бейиши",
  description: "Тоолор булуттарга тийип, горизонт – бул башталышы гана болгон жер.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ky" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="antialiased">
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
