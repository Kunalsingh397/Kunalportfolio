import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import ParticleBackground from "@/components/ParticleBackground";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-mono" }); // Using outfit as mono variable to get secondary font

export const metadata: Metadata = {
  title: "Kunal Singh | Portfolio",
  description: "Modern, responsive developer portfolio of Kunal Singh, B.Tech CSE Student and Full Stack Developer.",
};

import CursorGlow from "@/components/CursorGlow";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-black text-white antialiased selection:bg-fuchsia-500 selection:text-white relative z-0">
        <CursorGlow />
        <ParticleBackground />
        {children}
      </body>
    </html>
  );
}
