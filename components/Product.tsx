"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLocale, useTranslations } from "next-intl";
import { INSTAGRAM_DM } from "@/lib/site";

gsap.registerPlugin(useGSAP);

const IN_STOCK = true;

const PHOTO_SRCS = [
  "/nightfall/intuneric.png",
  "/nightfall/mana.PNG",
  "/nightfall/bratara.PNG",
  "/nightfall/04-set-complet.jpg",
  "/nightfall/05-capac-spate.jpg",
];

type Video = { src: string; srcMobile: string; poster: string; alt: string };
type Media = ({ type: "image"; src: string; alt: string }) | ({ type: "video" } & Video);

const PHOTO_MS = 4000;
const SITE = "https://www.offhour.ro";

export default function Product() {
  const t = useTranslations("Product");
  const locale = useLocale();
  const order = INSTAGRAM_DM;
  const section = useRef<HTMLElement>(null);

  const name = t("name");
  const price = t("price");
  const priceValue = t.raw("priceValue") as number;
  const priceCurrency = t("priceCurrency");
  const stock = t("stock");
  const intro = t("intro");
  const photosAlt = t.raw("photosAlt") as string[];
  const specs = t.raw("specs") as { label: string; value: string }[];
  const details = t.raw("details") as { title: string; body: string[] }[];

  const photos = PHOTO_SRCS.map((src, i) => ({
    src,
    alt: photosAlt[i] || "",
  }));

  const video: Video = {
    src: "/nightfall/wrist-1080.mp4",
    srcMobile: "/nightfall/wrist-720.mp4",
    poster: "/nightfall/wrist-poster.jpg",
    alt: t("videoAlt"),
  };

  const media: Media[] = [
    { type: "video", ...video },
    ...photos.map((p) => ({ type: "image" as const, ...p })),
  ];

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Off Hour ${name}`,
    description: t("ldDescription", { intro }),
    image: photos.map((p) => `${SITE}${p.src}`),
    brand: { "@type": "Brand", name: "Off Hour" },
    offers: {
      "@type": "Offer",
      url: `${SITE}${locale === "en" ? "/en" : ""}/#colectie`,
      price: priceValue,
      priceCurrency,
      availability: IN_STOCK ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

    useGSAP(
    () => {
      const title = section.current?.querySelector<HTMLElement>("[data-product-title]");
      const head = section.current?.querySelector<HTMLElement>("[data-product-head]");
      if (!title || !head) return;

      // Fara animatii: titlul apare direct
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        title.style.visibility = "visible";
        return;
      }

      // 1. literele urca din masca, pe rand
      // 2. o lumina de felinar (sodium) trece peste titlu
      // fromTo cu valori de start explicite, ca sa nu depinda de ce a ramas de la vizita trecuta
      const tl = gsap.timeline({ paused: true });
      tl.set(title, { autoAlpha: 1 })
        .fromTo(
          "[data-product-char]",
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: 0.035 },
        )
        .fromTo(
          "[data-product-sweep]",
          { "--sweep": "-100%" },
          { "--sweep": "200%", duration: 1.6, ease: "power2.inOut" },
          0.55,
        );

      // Porneste cand titlul ajunge pe ecran. Verificam si manual (nu doar cu observer):
      // cand revii pe pagina din alt link, Next o reafiseaza din cache si observer-ul poate rata momentul.
      let done = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) play();
        },
        { rootMargin: "0px 0px -15% 0px" },
      );
      const check = () => {
        const r = head.getBoundingClientRect();
        if (r.height > 0 && r.top < window.innerHeight * 0.85 && r.bottom > 0) play();
      };
      function play() {
        if (done) return;
        done = true;
        tl.play();
        io.disconnect();
        window.removeEventListener("scroll", check);
      }
      io.observe(head);
      window.addEventListener("scroll", check, { passive: true });
      const raf = requestAnimationFrame(() => requestAnimationFrame(check));

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", check);
        io.disconnect();
      };
    },
    { scope: section },
  );

  return (
    <section ref={section} id="colectie" className="relative isolate scroll-mt-20 overflow-hidden bg-black pb-20 pt-8 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_22%,rgba(255,178,36,0.11),transparent_70%)] max-lg:bg-[radial-gradient(ellipse_90%_45%_at_50%_62%,rgba(255,178,36,0.09),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_20%_45%,rgba(120,140,170,0.06),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.09] mix-blend-overlay bg-[url(/grain.svg)] bg-size-[180px]" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, "\\u003c") }}
      />

      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="order-2 lg:order-none lg:col-span-7">
          <Gallery
            media={media}
            galleryAria={t("galleryAria")}
            formatClipAria={(alt) => t("videoClipPrefix", { alt })}
          />
        </div>

        <div className="contents lg:block lg:col-span-5">
          <div className="contents lg:sticky lg:top-28 lg:block">
            <div data-product-head className="order-1 lg:order-none">
              <ProductTitle text={name} />

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mt-6 lg:flex-col lg:items-start lg:gap-3 lg:border-b lg:border-white/15 lg:pb-6">
                <p className="font-(family-name:--font-display) text-3xl font-semibold text-sodium lg:text-4xl">
                  {price}
                </p>
                <p className="inline-flex items-center gap-2.5 border border-sodium/40 bg-sodium/10 px-3 py-1.5 text-xs font-medium text-white lg:px-3.5 lg:py-2 lg:text-[13px]">
                  {stock}
                </p>
              </div>
            </div>

            <div className="order-3 lg:order-none">
              <p className="max-w-[52ch] text-sm leading-relaxed text-white/70 lg:mt-6">
                {intro}
              </p>

              <a
                href={order}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full justify-center bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black outline-offset-4 outline-sodium/70 shadow-[0_0_32px_-6px_rgba(255,178,36,0.45)] transition duration-300 hover:bg-sodium hover:outline-sodium hover:shadow-[0_0_24px_-6px_rgba(255,178,36,0.35)] focus-visible:outline-2 focus-visible:outline-sodium"
              >
                {t("cta")}
              </a>

              <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                    <dt className="text-white/50">{s.label}</dt>
                    <dd className="text-white">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-2 divide-y divide-white/10 border-b border-white/10">
                {details.map((d) => (
                  <details key={d.title} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-white outline-none focus-visible:underline [&::-webkit-details-marker]:hidden">
                      {d.title}
                      <span
                        aria-hidden
                        className="text-lg leading-none text-white/50 transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <div className="mt-3 space-y-2 text-sm leading-relaxed text-white/60">
                      {d.body.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-white/35">
                {t("disclaimer")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductTitle({ text }: { text: string }) {
  const words = text.split(" ");
  const letters = (
    <>
      {words.map((w, wi) => (
        <span key={wi} className="-my-[0.14em] inline-block overflow-hidden py-[0.14em] align-top">
          {w.split("").map((ch, ci) => (
            <span key={ci} data-product-char className="inline-block">
              {ch}
            </span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </>
  );

  return (
    <h2
      data-product-title
      aria-label={text}
      className="invisible relative font-(family-name:--font-display) text-[clamp(2.5rem,11vw,3rem)] font-bold uppercase leading-[0.9] tracking-tight text-white lg:text-[clamp(3rem,6vw,5rem)]"
    >
      <span aria-hidden className="block">
        {letters}
      </span>
      <span
        aria-hidden
        data-product-sweep
        className="pointer-events-none absolute inset-0 block text-sodium [--sweep:200%] [mask-image:linear-gradient(90deg,transparent,black_45%,black_55%,transparent)] [mask-position:var(--sweep)_0] [mask-repeat:no-repeat] [mask-size:40%_100%]"
      >
        {words.map((w, wi) => (
          <span key={wi} className="-my-[0.14em] inline-block py-[0.14em] align-top">
            {w}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
          </span>
        ))}
      </span>
    </h2>
  );
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Gallery({
  media,
  galleryAria,
  formatClipAria,
}: {
  media: Media[];
  galleryAria: string;
  formatClipAria: (alt: string) => string;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const bar = useRef<HTMLSpanElement>(null);

  const playing = auto && !reduce;
  const item = media[active];
  const next = () => setActive((i) => (i + 1) % media.length);

  const activeRef = useRef(active);
  activeRef.current = active;

  const register = useCallback((el: HTMLVideoElement, on: boolean) => {
    if (on) video.current = el;
    else if (video.current === el) video.current = null;
  }, []);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      let p = 0;
      if (item.type === "image") {
        p = (performance.now() - start) / PHOTO_MS;
        if (p >= 1) return next();
      } else if (video.current?.duration) {
        p = video.current.currentTime / video.current.duration;
      }
      if (bar.current) bar.current.style.transform = `scaleX(${Math.min(p, 1)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, playing, inView, item.type]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    pick((active + (dx < 0 ? 1 : -1) + media.length) % media.length);
  };

  return (
    <>
      <div
        ref={frame}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
        className="relative aspect-4/5 touch-pan-y select-none overflow-hidden bg-zinc-950"
      >
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0% 0% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, transition: { duration: 0, delay: 0.9 } }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {item.type === "video" ? (
              <GalleryVideo
                video={item}
                playing={playing ? inView : null}
                onEnded={() => {
                  if (activeRef.current === media.indexOf(item)) next();
                }}
                register={register}
                still={!!reduce}
              />
            ) : (
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="pointer-events-none object-cover"
                draggable={false}
                loading="eager"
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 grid grid-cols-6 gap-2 sm:gap-3" role="group" aria-label={galleryAria}>
        {media.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => pick(i)}
            aria-label={m.type === "video" ? formatClipAria(m.alt) : m.alt}
            aria-pressed={i === active}
            className={`relative aspect-4/5 overflow-hidden outline-none transition focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              i === active ? "opacity-100 ring-1 ring-white" : "opacity-40 hover:opacity-80"
            }`}
          >
            <Image
              src={m.type === "video" ? m.poster : m.src}
              alt=""
              fill
              sizes="12vw"
              loading="eager"
              className="object-cover"
            />
            {m.type === "video" && (
              <span aria-hidden className="absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center bg-black/70">
                <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor" className="ml-px text-white">
                  <path d="M0 0l8 4.5L0 9z" />
                </svg>
              </span>
            )}
            {playing && i === active && (
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/20">
                <span ref={bar} className="block h-full origin-left scale-x-0 bg-sodium" />
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

function GalleryVideo({
  video,
  playing,
  onEnded,
  register,
  still,
}: {
  video: Video;
  playing: boolean | null;
  onEnded: () => void;
  register: (el: HTMLVideoElement, on: boolean) => void;
  still: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const manual = playing === null;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    register(el, true);
    return () => register(el, false);
  }, [register]);

  useEffect(() => {
    const el = ref.current;
    if (!el || manual) return;
    if (playing) el.play().catch(() => {});
    else el.pause();
  }, [playing, manual]);

  return (
    <video
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      poster={video.poster}
      muted
      playsInline
      autoPlay={manual && !still}
      controls={still}
      loop={manual}
      onEnded={manual ? undefined : onEnded}
      preload="auto"
      aria-label={video.alt}
    >
      <source src={video.srcMobile} type="video/mp4" media="(max-width: 767px)" />
      <source src={video.src} type="video/mp4" />
    </video>
  );
}