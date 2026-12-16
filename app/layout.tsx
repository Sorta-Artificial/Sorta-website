import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sorta — Every plastic, in its place.",
  description:
    "Every plastic, in its place. Sorta pairs an AI sorting machine with an all-in-one platform that digitises supplier acquisition, tracks material flows and automates plastic identification and separation.",
  icons: { icon: "/Logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#141413",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
