import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteLink from "@/components/SiteLink";
import { CITY } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "DesprePage.meta" });
  const isEn = locale === "en";

  return {
    title: t("title"),
    description: t("description", { city: CITY }),
    alternates: {
      canonical: isEn ? "/en/despre" : "/despre",
      languages: {
        ro: "/despre",
        en: "/en/despre",
      },
    },
  };
}

export default async function DesprePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("DesprePage");

  const introParagraphs = t.raw("introParagraphs") as string[];
  const whyParagraphs = t.raw("whyParagraphs") as string[];
  const steps = t.raw("steps") as { title: string; body: string }[];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_80%_30%,rgba(255,178,36,0.09),transparent_70%)]" />
          </div>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-6 lg:pt-6">
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.35em] text-white/60">
                {t("eyebrow", { city: CITY })}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-tight">
                {t("headingLine1")}
                <span className="mt-[0.12em] block text-white/40">{t("headingLine2")}</span>
              </h1>
              <div className="mt-10 max-w-[56ch] space-y-5 text-base leading-relaxed text-white/75">
                {introParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative aspect-[4/5] overflow-hidden ring-1 ring-white/10">
                <Image
                  src="/nightfall/02-pe-mana.jpg"
                  alt={t("imageAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.92] tracking-tight lg:col-span-5">
              {t("whyTitleLine1")}
              <span className="mt-[0.12em] block text-sodium">{t("whyTitleLine2")}</span>
            </h2>
            <div className="max-w-[56ch] space-y-5 text-base leading-relaxed text-white/75 lg:col-span-6 lg:col-start-7 lg:pt-3">
              {whyParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.92] tracking-tight">
              {t("howTitle")}
            </h2>
            <ol className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="bg-black pb-8 pt-6 md:pr-10 md:[&:not(:first-child)]:pl-10">
                  <span
                    aria-hidden
                    className="font-[family-name:var(--font-display)] text-6xl font-bold leading-none text-white/15"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-base font-medium">{s.title}</h3>
                  <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-white/60">{s.body}</p>
                </li>
              ))}
            </ol>

            <SiteLink
              href="/#colectie"
              className="mt-14 inline-flex justify-center bg-white px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black transition duration-300 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t("cta")}
            </SiteLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}