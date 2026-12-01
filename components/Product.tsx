"use client";

/**
- Sectiunea de produs (#colectie).
- Animatie doar pe titlu (o singura data, cand ajunge pe ecran, inclusiv dupa refresh
  pe /#colectie): literele urca din masca, apoi trece peste ele o lumina sodium.
- Pozele: public/nightfall/01-cadran.jpg ... 05-capac-spate.jpg (toate 4:5).
- Tot ce e marcat TODO trebuie verificat de tine inainte sa fie pus live.
 */

import { useRef, useState } from "react";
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
  { src: "/nightfall/02-pe-mana.jpg", alt: "Nightfall Edition purtat la mână, în mașină" },
  { src: "/nightfall/03-bratara.jpg", alt: "Brățara din oțel frosted și închizătoarea ascunsă" },
  { src: "/nightfall/04-set-complet.jpg", alt: "Ceasul în cutia originală Casio, cu cardurile de garanție și manualul" },
  { src: "/nightfall/05-capac-spate.jpg", alt: "Capacul din spate original Casio GA-2100, cu gravura modulului 5611" },
];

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

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Product() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const order = INSTAGRAM_DM;
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const title = section.current?.querySelector("[data-product-title]");
        // Urmarim coloana, nu titlul: titlul e sticky pe desktop.
        const col = section.current?.querySelector("[data-product-info]");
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
    <section ref={section} id="colectie" className="relative isolate scroll-mt-20 overflow-hidden bg-black py-20 lg:py-32">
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

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Galerie */}
        <div className="lg:col-span-7">
          <div className="relative aspect-4/5 overflow-hidden bg-zinc-950">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: reduce ? 1 : 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <Image
                  src={PHOTOS[active].src}
                  alt={PHOTOS[active].alt}
                  fill
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  className="object-cover"
                  loading="eager"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-3 grid grid-cols-5 gap-3" role="group" aria-label="Alege fotografia">
            {PHOTOS.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={p.alt}
                aria-pressed={i === active}
                className={`relative aspect-4/5 overflow-hidden outline-none transition focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                  i === active ? "opacity-100 ring-1 ring-white" : "opacity-40 hover:opacity-80"
                }`}
              >
                <Image src={p.src} alt="" fill sizes="12vw" loading="eager" className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Informatii */}
        <div data-product-info className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ProductTitle text={PRODUCT.name} />

            <div className="mt-6 flex flex-col items-start gap-3 border-b border-white/15 pb-6">
              <p className="font-(family-name:--font-display) text-4xl font-semibold text-sodium">
                {PRODUCT.price}
              </p>
              <p className="inline-flex items-center gap-2.5 border border-sodium/40 bg-sodium/10 px-3.5 py-2 text-[13px] font-medium text-white">
                {PRODUCT.stock}
              </p>
            </div>

            <p className="mt-6 max-w-[52ch] text-sm leading-relaxed text-white/70">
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
      className="invisible relative font-(family-name:--font-display) text-[clamp(3rem,6vw,5rem)] font-bold uppercase leading-[0.9] tracking-tight text-white"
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