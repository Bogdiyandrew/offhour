"use client";

/**
- Sectiunea de produs (#colectie).
- Pe telefon: titlu + pret -> galerie -> descriere, buton, specificatii.
  Pe desktop: galeria in stanga, textul in dreapta (sticky).
- Animatie doar pe titlu (o singura data, cand ajunge pe ecran, inclusiv dupa refresh
  pe /#colectie): literele urca din masca, apoi trece peste ele o lumina sodium.
- Pozele si clipul: public/nightfall/ (toate 4:5). Clipul are varianta 1080 (desktop) si 720 (telefon).
- Tot ce e marcat TODO trebuie verificat de tine inainte sa fie pus live.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { INSTAGRAM_DM } from "@/lib/site";
gsap.registerPlugin(useGSAP);

const PRODUCT = {
  name: "Nightfall Edition",
  price: "1.299 lei",
  priceValue: 1299, // acelasi pret, ca numar, pentru Google
  inStock: true, // TODO: false cand se vinde
  stock: "O singură bucată disponibilă", // TODO: actualizeaza cand se vinde
  intro:
    "Complet negru: carcasă, brățară și cadran. Oțelul e sablat fin, așa că nu face reflexii. De la distanță pare mat și discret, iar de aproape vezi granulația pe fiecare za.",
};

const PHOTOS = [
  { src: "/nightfall/06-intuneric.jpg", alt: "Nightfall Edition în întuneric, cu limbile luminescente verzi" },
  { src: "/nightfall/02-pe-mana.jpg", alt: "Nightfall Edition purtat la mână, în mașină" },
  { src: "/nightfall/03-bratara.jpg", alt: "Brățara din oțel frosted și închizătoarea ascunsă" },
  { src: "/nightfall/04-set-complet.jpg", alt: "Ceasul în cutia originală Casio, cu cardurile de garanție și manualul" },
  { src: "/nightfall/05-capac-spate.jpg", alt: "Capacul din spate original Casio GA-2100, cu gravura modulului 5611" },
];

type Video = { src: string; srcMobile: string; poster: string; alt: string };

// Clipul din galerie. Pe telefon se incarca varianta de 720p (mai usoara).
const VIDEO: Video = {
  src: "/nightfall/wrist-1080.mp4",
  srcMobile: "/nightfall/wrist-720.mp4",
  poster: "/nightfall/wrist-poster.jpg",
  alt: "Nightfall Edition la încheietură, rotit ca să se vadă brățara și închizătoarea",
};

// Ordinea din galerie = ordinea in care ruleaza singura: clipul -> pozele -> de la capat.
type Media = ({ type: "image" } & (typeof PHOTOS)[number]) | ({ type: "video" } & Video);
const MEDIA: Media[] = [
  { type: "video", ...VIDEO },
  ...PHOTOS.map((p) => ({ type: "image" as const, ...p })),
];

const PHOTO_MS = 4000; // cat sta fiecare poza cand galeria merge singura

const SPECS = [
  { label: "Modul", value: "Casio G-Shock GA-2100 original (5611)" },
  { label: "Carcasă și brățară", value: "Oțel inoxidabil, finisaj frosted negru" },
  { label: "Cadran", value: "Custom, negru, fără logo" },
  { label: "Funcții", value: "Ora pe glob, cronometru, timer, alarme, iluminare LED" },
  { label: "Diametru carcasă", value: "44 mm" }, // TODO: masoara-l tu
  { label: "Închidere", value: "Tip fluture, ascunsă" },
];

const DETAILS = [
  {
    title: "Ce primești în cutie",
    body: [
      "Ceasul Nightfall Edition, asamblat și reglat pe mărimea ta.",
      "Cutia originală Casio G-Shock, cardurile de garanție și manualul.",
      "O șurubelniță pentru scos zalele, ca să reglezi brățara pe mâna ta.",
    ],
  },
  {
    title: "Rezistența la apă",
    body: [
      "Modulul Casio are din fabrică 20 BAR. La montare carcasa se deschide, deci nu pot garanta etanșeitatea inițială.",
      "Ceasul rezistă la ploaie și stropi. Nu e pentru înot, duș sau scufundare.",
    ],
  },
  {
    title: "Comandă și livrare",
    body: [
      // TODO: confirma termenul si metoda de plata
      "Îmi scrii pe Instagram, stabilim mărimea brățării și îl trimit prin curier în 1–3 zile lucrătoare.",
    ],
  },
];

// Date structurate pentru Google (JSON-LD): invizibile pe pagina, ii spun lui Google
// ca aici e un produs, cat costa si daca e in stoc.
const SITE = "https://www.offhour.ro";
const PRODUCT_LD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `Off Hour ${PRODUCT.name}`,
  description: `Casio G-Shock GA-2100 original, cu carcasă și brățară din oțel inoxidabil cu finisaj frosted negru. ${PRODUCT.intro}`,
  image: PHOTOS.map((p) => `${SITE}${p.src}`),
  brand: { "@type": "Brand", name: "Off Hour" },
  offers: {
    "@type": "Offer",
    url: `${SITE}/#colectie`,
    price: PRODUCT.priceValue,
    priceCurrency: "RON",
    availability: PRODUCT.inStock ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
    itemCondition: "https://schema.org/NewCondition",
  },
};

export default function Product() {
  const order = INSTAGRAM_DM;
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const title = section.current?.querySelector("[data-product-title]");
        // Urmarim blocul cu titlul si pretul (IntersectionObserver merge si cu sticky).
        const col = section.current?.querySelector("[data-product-head]");
        if (!title || !col) return;

        gsap.set("[data-product-char]", { yPercent: 110 });
        gsap.set("[data-product-sweep]", { "--sweep": "-100%" });
        gsap.set(title, { autoAlpha: 1 });

        // 1. literele urca din masca, pe rand
        // 2. o lumina de felinar (sodium) trece peste titlu
        const tl = gsap.timeline({ paused: true });
        tl.to("[data-product-char]", {
          yPercent: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.035,
        }).to(
          "[data-product-sweep]",
          { "--sweep": "200%", duration: 1.6, ease: "power2.inOut" },
          0.55,
        );

        // IntersectionObserver in loc de ScrollTrigger: raspunde si la prima verificare
        // (refresh pe /#colectie, venit din alt link), nu doar la scroll.
        const io = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            tl.play();
            io.disconnect();
          },
          { rootMargin: "0px 0px -15% 0px" },
        );
        io.observe(col);
        return () => io.disconnect();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-product-title]", { autoAlpha: 1 });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} id="colectie" className="relative isolate scroll-mt-20 overflow-hidden bg-black pb-20 pt-8 lg:py-32">
      {/* Fundal: lumina calda de felinar in spatele coloanei cu pretul + grain de film.
          Static, ca sa nu concureze cu video-ul. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_78%_22%,rgba(255,178,36,0.11),transparent_70%)] max-lg:bg-[radial-gradient(ellipse_90%_45%_at_50%_62%,rgba(255,178,36,0.09),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_70%_at_20%_45%,rgba(120,140,170,0.06),transparent_70%)]" />
        <div className="absolute inset-0 opacity-[0.09] mix-blend-overlay bg-[url(/grain.svg)] bg-size-[180px]" />
      </div>

      {/* Date pentru Google, nu se vad pe pagina */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_LD).replace(/</g, "\\u003c") }}
      />

      {/* Pe telefon ordinea e: titlu + pret -> galerie -> restul.
          Pe desktop: galeria in stanga, tot textul in dreapta (sticky). "contents" face ca pe
          telefon blocurile din coloana din dreapta sa devina randuri separate in grid. */}
      <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Galerie */}
        <div className="order-2 lg:order-none lg:col-span-7">
          <Gallery />
        </div>

        {/* Informatii */}
        <div className="contents lg:block lg:col-span-5">
          <div className="contents lg:sticky lg:top-28 lg:block">
            {/* Titlu + pret: pe telefon deasupra galeriei */}
            <div data-product-head className="order-1 lg:order-none">
              <ProductTitle text={PRODUCT.name} />

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 lg:mt-6 lg:flex-col lg:items-start lg:gap-3 lg:border-b lg:border-white/15 lg:pb-6">
                <p className="font-(family-name:--font-display) text-3xl font-semibold text-sodium lg:text-4xl">
                  {PRODUCT.price}
                </p>
                <p className="inline-flex items-center gap-2.5 border border-sodium/40 bg-sodium/10 px-3 py-1.5 text-xs font-medium text-white lg:px-3.5 lg:py-2 lg:text-[13px]">
                  {PRODUCT.stock}
                </p>
              </div>
            </div>

            {/* Restul: pe telefon sub galerie */}
            <div className="order-3 lg:order-none">
              <p className="max-w-[52ch] text-sm leading-relaxed text-white/70 lg:mt-6">
                {PRODUCT.intro}
              </p>

              <a
                href={order}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full justify-center bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black outline-offset-4 outline-sodium/70 shadow-[0_0_32px_-6px_rgba(255,178,36,0.45)] transition duration-300 hover:bg-sodium hover:outline-sodium hover:shadow-[0_0_24px_-6px_rgba(255,178,36,0.35)] focus-visible:outline-2 focus-visible:outline-sodium"
              >
                Comandă ceasul
              </a>

              <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                {SPECS.map((s) => (
                  <div key={s.label} className="grid grid-cols-[9rem_1fr] gap-4 py-3 text-sm">
                    <dt className="text-white/50">{s.label}</dt>
                    <dd className="text-white">{s.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-2 divide-y divide-white/10 border-b border-white/10">
                {DETAILS.map((d) => (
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
                Off Hour nu este afiliat și nu este aprobat de Casio.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Titlul impartit pe litere. Fiecare cuvant are masca lui (ca sa nu se vada litere
 * de pe randul 1 peste randul 2 cand titlul se rupe pe doua randuri).
 * Peste el, o copie in sodium care se vede doar prin "fasia de lumina" (mask-image).
 * invisible pana porneste animatia, ca sa nu clipeasca.
 */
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

/**
 * Galeria care merge singura: clipul -> pozele (cate 4s) -> de la capat.
 * - Trecerea intre ele: noul cadru "acopera" vechiul de jos in sus (wipe).
 * - Sub thumbnail-ul activ, o bara sodium arata cat mai e pana la urmatorul.
 * - Cand omul apasa pe un thumbnail sau da swipe, galeria se opreste si ramane la alegerea lui.
 * - Merge doar cat e pe ecran; cu "reduce motion" nu merge singura deloc.
 */
function Gallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const bar = useRef<HTMLSpanElement>(null);

  const playing = auto && !reduce;
  const item = MEDIA[active];
  const next = () => setActive((i) => (i + 1) % MEDIA.length);

  // indexul curent, citit din callback-uri (clipul vechi care iese nu are voie sa schimbe slide-ul)
  const activeRef = useRef(active);
  activeRef.current = active;

  // clipul curent se inregistreaza aici, ca bara de progres sa-i citeasca timpul
  const register = useCallback((el: HTMLVideoElement, on: boolean) => {
    if (on) video.current = el;
    else if (video.current === el) video.current = null;
  }, []);

  // galeria e pe ecran?
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // pozele: trec la urmatoarea dupa PHOTO_MS. Clipul trece singur cand se termina (onEnded).
  // In acelasi loc, bara de progres se actualizeaza la fiecare frame.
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

  // swipe stanga/dreapta pe imaginea mare (pe telefon toata lumea incearca asta)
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
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return; // prea scurt sau e scroll vertical
    pick((active + (dx < 0 ? 1 : -1) + MEDIA.length) % MEDIA.length);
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
            // cel vechi ramane dedesubt pana il acopera complet cel nou
            exit={{ opacity: 0, transition: { duration: 0, delay: 0.9 } }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {item.type === "video" ? (
              <GalleryVideo
                video={item}
                playing={playing ? inView : null}
                onEnded={() => {
                  if (activeRef.current === MEDIA.indexOf(item)) next();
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

      <div className="mt-3 grid grid-cols-6 gap-2 sm:gap-3" role="group" aria-label="Alege fotografia sau clipul">
        {MEDIA.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => pick(i)}
            aria-label={m.type === "video" ? `Clip: ${m.alt}` : m.alt}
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
              // semn de "clip": triunghi mic in colt
              <span aria-hidden className="absolute bottom-1 left-1 flex h-5 w-5 items-center justify-center bg-black/70">
                <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor" className="ml-px text-white">
                  <path d="M0 0l8 4.5L0 9z" />
                </svg>
              </span>
            )}
            {/* bara de progres, doar pe cel activ si doar cat galeria merge singura */}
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

/**
 * Clip din galerie, mut, fara bara de control.
 * - muted se pune si din JS: React nu scrie atributul in HTML, iar fara el iPhone nu porneste clipul.
 */
function GalleryVideo({
  video,
  playing,
  onEnded,
  register,
  still,
}: {
  video: Video;
  playing: boolean | null; // null = galeria nu merge singura (omul a ales clipul sau reduce motion)
  onEnded: () => void;
  register: (el: HTMLVideoElement, on: boolean) => void;
  still: boolean; // reduce motion: nu porneste singur, are butoane de control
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

  // in modul automat: porneste/opreste dupa cum galeria e sau nu pe ecran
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
      loop={manual} // ales manual: se repeta. In automat: la final trece la urmatorul
      onEnded={manual ? undefined : onEnded}
      preload="auto"
      aria-label={video.alt}
    >
      <source src={video.srcMobile} type="video/mp4" media="(max-width: 767px)" />
      <source src={video.src} type="video/mp4" />
    </video>
  );
}