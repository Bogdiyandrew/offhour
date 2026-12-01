import type { Metadata } from "next";
import { Inter, Space_Grotesk, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space",
});

const display = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "OFF HOUR | Custom Frosted G-Shock",
  description:
    "Casio G-Shock GA-2100 originale, montate manual în carcase și brățări din oțel inoxidabil cu finisaj frosted.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
        <html lang="ro" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${display.variable} font-sans bg-zinc-950 text-zinc-100 antialiased`}
      >
        <SmoothScroll>{children}</SmoothScroll>
                <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] opacity-[0.045] mix-blend-screen [background-image:url(/grain.svg)] [background-size:180px]"
        />
      </body>
    </html>
  );
}