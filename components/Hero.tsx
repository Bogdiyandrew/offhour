"use client";

import { useEffect, useRef } from "react";
import { getImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import ScrollLink from "@/components/ScrollLink";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Doua poze: 16:9 pe desktop, 9:16 (mai intunecata) pe telefon.
// Browserul o descarca doar pe cea potrivita.
const HERO_ALT = "Ceas Off Hour negru, cu finisaj frosted, purtat la încheietură";
const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({
  alt: HERO_ALT,
  src: "/hero-desktop.jpg",
  width: 1920,
  height: 1080,
  sizes: "84vw",
});
const {
  props: { srcSet: mobileSrcSet, ...heroImg },
} = getImageProps({
  alt: HERO_ALT,
  src: "/hero-mobile-dark.jpg",
  width: 1080,
  height: 1920,
  sizes: "100vw",
});

export default function Hero() {
  const t = useTranslations("Hero");
  const root = useRef<HTMLElement>(null);
  const rawLines = t.raw("lines") as string[];
  const lines = rawLines.map((text, i) => ({ text, dim: i > 0 }));

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let width = window.innerWidth;

    const measure = () => {
      const probe = document.createElement("div");
      probe.style.cssText =
        "position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const lvh = probe.offsetHeight;
      probe.style.height = "100svh";
      const svh = probe.offsetHeight;
      probe.remove();

      el.style.setProperty("--hero-h", `${lvh}px`);
      el.style.setProperty("--hero-gap", `${Math.max(0, lvh - svh)}px`);
      el.style.setProperty("--hero-svh", `${svh}px`);
      el.dataset.short = svh < 700 && window.innerWidth < 1024 ? "1" : "0";
    };

    measure();
    ScrollTrigger.refresh();

    const onResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      measure();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.set("[data-hero-content]", { autoAlpha: 1 })
          .from("[data-hero-photo]", { autoAlpha: 0, scale: 1.08, duration: 2.2, ease: "power2.out" }, 0)
          .from("[data-hero-eyebrow]", { autoAlpha: 0, y: 12, duration: 1 }, 0.25)
          .from("[data-hero-line]", { yPercent: 115, duration: 1.3, stagger: 0.12 }, 0.35)
          .from("[data-hero-sub]", { autoAlpha: 0, y: 16, duration: 1 }, 0.85)
          .from("[data-hero-cta]", { autoAlpha: 0, y: 16, duration: 1 }, 0.95);

        gsap.fromTo(
          "[data-hero-zoom]",
          { scale: 1 },
          {
            scale: 1.12,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-hero-fade]",
          { autoAlpha: 1, y: 0 },
          {
            autoAlpha: 0,
            y: -60,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: root.current, start: "15% top", end: "70% top", scrub: true },
          },
        );

        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(id);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-hero-content]", { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-hero
      className="group relative isolate flex min-h-[var(--hero-h,100lvh)] items-end overflow-hidden bg-black"
    >
      {/* Poza. Telefon: pe tot ecranul, ca un poster (pe ecrane scurte coboara putin,
          ca ceasul sa nu intre sub titlu). Desktop: impinsa spre dreapta.
          Doua straturi: unul pentru intrare (photo), unul pentru zoom-ul la scroll (zoom). */}
      <div
        data-hero-photo
        className="absolute inset-0 -z-10 overflow-hidden group-data-[short=1]:translate-y-[12%] lg:inset-y-0 lg:left-[26%] lg:right-[-10%] lg:group-data-[short=1]:translate-y-0"
      >
        <div data-hero-zoom className="absolute inset-0 will-change-transform">
          <picture>
            <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="84vw" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              {...heroImg}
              srcSet={mobileSrcSet}
              alt={HERO_ALT}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[50%_50%] [mask-image:linear-gradient(to_bottom,transparent,black_16%)] lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]"
            />
          </picture>
        </div>
      </div>

      {/* Telefon: umbra sus (sub titlu) si jos (sub buton). Mijlocul ramane liber pentru ceas. */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(14,16,19,0.92)_0%,rgba(14,16,19,0.7)_28%,rgba(14,16,19,0)_45%),linear-gradient(to_top,#0E1013_0%,rgba(14,16,19,0.85)_18%,rgba(14,16,19,0)_34%)] lg:hidden" />
      {/* Desktop: stanga neagra sub text, se deschide spre ceas */}
      <div className="absolute inset-0 -z-10 hidden lg:block bg-[linear-gradient(to_right,#0E1013_26%,rgba(14,16,19,0.8)_36%,rgba(14,16,19,0.1)_60%,rgba(14,16,19,0.3)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-1/3 lg:block bg-gradient-to-t from-black to-transparent" />

      <div data-hero-fade className="w-full self-stretch lg:self-auto">
        {/* Telefon: coloana pe toata inaltimea, titlul sus, butonul jos. Desktop: totul jos, ca inainte. */}
        <div
          data-hero-content
          className="invisible mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 pb-[calc(2rem+var(--hero-gap,0px))] pt-28 lg:block lg:h-auto lg:px-8 lg:pb-28 lg:pt-36"
        >
          <div>
            <p
              data-hero-eyebrow
              className="mb-5 hidden text-[11px] font-medium uppercase tracking-[0.35em] text-white/70 sm:block"
            >
              {t("eyebrow")}
            </p>

            <h1 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(2.4rem,min(13.5vw,calc(var(--hero-svh,100svh)*0.072)),4.25rem)] font-bold uppercase leading-[0.92] tracking-tight text-white lg:mt-0 lg:text-[clamp(2.75rem,min(7vw,11vh),6.5rem)]">
              {lines.map((l, i) => (
                <span
                  key={i}
                  className={`-my-[0.14em] block overflow-hidden py-[0.14em] ${i === 1 ? "mt-[0.12em]" : ""}`}
                >
                  <span data-hero-line className={`block whitespace-nowrap ${l.dim ? "text-white/40" : ""}`}>
                    {l.text}
                  </span>
                  {i < lines.length - 1 && " "}
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-8 max-w-lg lg:mt-10">
            <p data-hero-sub className="text-base leading-relaxed text-white/75 group-data-[short=1]:hidden">
              {t("sub")}
            </p>
            <div data-hero-cta>
              <ScrollLink
                to="colectie"
                className="mt-6 inline-flex w-full justify-center bg-white px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black transition duration-300 hover:bg-sodium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              >
                {t("cta")}
              </ScrollLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}