import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Barlow_Condensed } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";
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

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const isEn = locale === "en";

  return {
    metadataBase: new URL("https://www.offhour.ro"),
    title: {
      default: t("defaultTitle"),
      template: t("titleTemplate"),
    },
    description: t("description"),
    applicationName: "Off Hour",
    icons: {
      icon: [
        { url: "/icon.png", type: "image/png", sizes: "96x96" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: "/icon.png",
    },
    alternates: {
      canonical: isEn ? "/en" : "/",
      languages: {
        ro: "/",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: t("ogLocale"),
      siteName: "Off Hour",
      url: isEn ? "/en" : "/",
      title: t("defaultTitle"),
      description: t("description"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("description"),
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0E1013",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as "ro" | "en")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${display.variable} font-sans bg-zinc-950 text-zinc-100 antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>{children}</SmoothScroll>
        </NextIntlClientProvider>
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] opacity-[0.045] mix-blend-screen [background-image:url(/grain.svg)] [background-size:180px]"
        />
      </body>
    </html>
  );
}