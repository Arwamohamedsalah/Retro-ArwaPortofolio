import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";
import { RetroCursor } from "@/components/retro/RetroCursor";

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Arwa Mohamed Salah — Retro Future Portfolio",
  description:
    "UI/UX Designer + React.js & Next.js Developer. Designing digital experiences from the future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="relative z-10 min-h-full flex flex-col bg-[var(--paper)] text-[var(--ink)]">
        <div className="scanlines" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <RetroCursor />
        {children}
      </body>
    </html>
  );
}
