import type { Metadata } from "next";
import { Barlow_Condensed, Source_Sans_3 } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://irlgamers.com"),
  title: {
    default: "IRLGamers Spelnyheter · irlgamers.com",
    template: "%s · IRLGamers Spelnyheter",
  },
  description:
    "Svenska spelnyheter, recensioner, esport och guider. Följ de senaste släppen och läs IRLGamers Spelnyheter på irlgamers.com.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sv" className={`${sourceSans.variable} ${barlow.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#08090d] text-[#f3f4f7]">
        <Suspense fallback={<div className="h-[61px] border-b border-white/10" />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
