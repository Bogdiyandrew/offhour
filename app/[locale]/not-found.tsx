import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteLink from "@/components/SiteLink";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("NotFound");
  return {
    title: t("metaTitle"),
    robots: { index: false },
  };
}

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_55%_at_25%_70%,rgba(255,178,36,0.08),transparent_70%)]"
        />

        <div className="mx-auto flex min-h-[80svh] max-w-7xl flex-col justify-end px-6 pb-20 pt-36 lg:px-8 lg:pb-28">
          <p
            aria-hidden
            className="select-none font-[family-name:var(--font-display)] text-[clamp(7rem,32vw,18rem)] font-bold leading-[0.8] tracking-tight text-white/[0.07]"
          >
            404
          </p>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.6rem,9vw,4.5rem)] font-bold uppercase leading-[0.92] tracking-tight">
            {t("headingLine1")}
            <span className="mt-[0.12em] block text-white/40">{t("headingLine2")}</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <SiteLink
              href="/#colectie"
              className="inline-flex justify-center bg-white px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black transition duration-300 hover:bg-sodium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t("ctaPrimary")}
            </SiteLink>
            <SiteLink
              href="/"
              className="inline-flex justify-center border border-white/30 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-white transition duration-300 hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t("ctaSecondary")}
            </SiteLink>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}