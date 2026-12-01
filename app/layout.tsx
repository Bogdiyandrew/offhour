import type { Metadata, Viewport } from "next";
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

const DESCRIPTION =
  "Casio G-Shock GA-2100 originale, montate manual în carcase și brățări din oțel inoxidabil cu finisaj frosted.";

export const metadata: Metadata = {
  // adresa de baza: din ea se construiesc linkurile absolute (imaginea OG, canonical)
    metadataBase: new URL("https://www.offhour.ro"),
  title: {
    default: "OFF HOUR | Custom Frosted G-Shock",
    template: "%s | OFF HOUR", // paginile scriu doar "Despre noi", restul se adauga singur
  },
  description: DESCRIPTION,
  applicationName: "Off Hour",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "Off Hour",
    url: "/",
    title: "OFF HOUR | Custom Frosted G-Shock",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "OFF HOUR | Custom Frosted G-Shock",
    description: DESCRIPTION,
  },
};

// Culoarea barei browserului pe telefon (Safari, Chrome) = fundalul site-ului
export const viewport: Viewport = {
  themeColor: "#0E1013",
  colorScheme: "dark",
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