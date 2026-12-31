import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navigation, Footer } from "@/components/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Harrison Eze — Hary. Software Engineer · Blockchain · AI · Developer Relations",
  description:
    "Harrison Eze (Harystyles) is a Lagos-based software engineer and blockchain developer. He builds applications, smart contracts and AI agents where software touches money, governance, and infrastructure — and shares what he learns.",
  openGraph: {
    title: "Harrison Eze — Hary. Software Engineer · Blockchain · AI · Developer Relations",
    description: "Software engineer, blockchain developer, and DevRel advocate in Nigeria. Building useful things and sharing what I learn.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: React.PropsWithChildren) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
