import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RentalProvider } from "@/components/RentalProvider";
import { SubscriptionProvider } from "@/components/SubscriptionProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "IRLGamers Film · irlgamers.com/film",
    template: "%s · IRLGamers Film",
  },
  description:
    "Se svenska filmer och svenska serieavsnitt på IRLGamers Film. Skaffa 720p, 1080p eller 4K, eller hyr en film i 48 timmar på irlgamers.com/film.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sv" className={`${outfit.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#07080b] text-[#f4efe6]">
        <SubscriptionProvider>
          <RentalProvider>
            <Suspense fallback={<div className="h-[61px] border-b border-white/10" />}>
              <Header />
            </Suspense>
            <main className="flex-1">{children}</main>
            <Footer />
          </RentalProvider>
        </SubscriptionProvider>
      </body>
    </html>
  );
}
