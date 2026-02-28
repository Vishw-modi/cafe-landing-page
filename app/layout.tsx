import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import GSAPInitializer from "@/components/motion/GSAPInitializer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aura | Artisanal Cafe",
  description: "Experience the craft of premium coffee.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="smooth-scroll">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`} suppressHydrationWarning>
        <GSAPInitializer />
        {children}
      </body>
    </html>
  );
}
