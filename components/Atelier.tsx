"use client";

/**
 * Animatii:
 *  1. Titlul urca rand cu rand din spatele unei masti (ca in hero), o singura data.
 *  2. Cand slider-ul intra in ecran, se misca singur o data stanga-dreapta,
 *     ca omul sa inteleaga ca poate trage de el. Se opreste imediat daca userul il atinge.
 * Cu "reduce motion" nu se anima nimic.
 */

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const QUOTE = {
  text: "Fiecare minut pe care îl petreci supărat îți fură șaizeci de secunde de fericire de pe cadranul vieții.",
  author: "Ralph Waldo Emerson",
};

const BEFORE = {
  src: "/nightfall/ga2100-original.jpg",
  alt: "Casio G-Shock GA-2100 negru, de fabrică, cu carcasă din rășină",
  label: "GA-2100 de fabrică",
};

const AFTER = {
  src: "/nightfall/01-cadran.jpg",
  alt: "Același ceas transformat în Off Hour Nightfall Edition, cu carcasă și brățară din oțel frosted",
  label: "Nightfall Edition",
};

const TITLE = [
  { text: "Același Casio", dim: false },
  { text: "Alt ceas.", dim: true },
];

export default function Atelier() {
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const section = useRef<HTMLElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<gsap.core.Timeline | null>(null);
  const touched = useRef(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Titlul
        gsap.from("[data-atelier-line]", {
          yPercent: 115,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-atelier-title]", start: "top 85%", once: true },
        });

        // 2. Hint pe slider: 50 -> 32 -> 68 -> 50
        const p = { v: 50 };
        const tl = gsap.timeline({ paused: true, onUpdate: () => setPos(p.v) });
        tl.to(p, { v: 32, duration: 0.9, ease: "power2.inOut" }, 0.3)
          .to(p, { v: 68, duration: 1.2, ease: "power2.inOut" })
          .to(p, { v: 50, duration: 0.9, ease: "power2.inOut" });
        hint.current = tl;

        ScrollTrigger.create({
          trigger: box.current,
          start: "top 60%",
          once: true,
          onEnter: () => {
            if (!touched.current) tl.play();
          },
        });
      });
    },
    { scope: section },
  );

  // userul a pus mana pe slider: hint-ul dispare pentru totdeauna
  const stopHint = () => {
    touched.current = true;
    hint.current?.kill();
    hint.current = null;
  };

  const moveTo = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <section
      ref={section}
      id="atelier"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/10 bg-black py-20 lg:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_30%_55%,rgba(150,170,200,0.09),transparent_70%)] max-lg:bg-[radial-gradient(ellipse_90%_40%_at_50%_45%,rgba(150,170,200,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_35%_40%_at_85%_85%,rgba(255,178,36,0.07),transparent_70%)]" />
        <div className="absolute inset-0 bg-[url(/grain.svg)] bg-size-[180px] opacity-[0.18] mix-blend-screen" />
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <h2
          data-atelier-title
          className="font-(family-name:--font-display) text-[clamp(2.75rem,5vw,4.5rem)] font-bold uppercase leading-[0.92] tracking-tight text-white lg:order-2 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-start"
        >
          {TITLE.map((l, i) => (
            // Masca: padding-ul lasa loc pentru virgula de la Ș
            <span
              key={l.text}
              className={`-my-[0.14em] block overflow-hidden py-[0.14em] ${i === 1 ? "mt-[0.42em]" : ""}`}
            >
              <span data-atelier-line className={`block ${l.dim ? "text-white/40" : ""}`}>
                {l.text}
              </span>
            </span>
          ))}
        </h2>

        <div className="lg:order-1 lg:col-span-7 lg:row-span-2 lg:row-start-1">
          <div
            ref={box}
            className={`relative aspect-4/5 touch-pan-y select-none overflow-hidden bg-black ring-1 ring-white/10 ${dragging ? "cursor-grabbing" : "cursor-ew-resize"}`}
            onPointerDown={(e) => {
              stopHint();
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
              moveTo(e.clientX);
            }}
            onPointerMove={(e) => dragging && moveTo(e.clientX)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          >
            <Image
              src={AFTER.src}
              alt={AFTER.alt}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="pointer-events-none object-cover"
              draggable={false}
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Image
                src={BEFORE.src}
                alt={BEFORE.alt}
                fill
                sizes="(min-width: 1024px) 56vw, 100vw"
                className="pointer-events-none object-cover"
                draggable={false}
              />
            </div>

            <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-sodium bg-black/70 text-sodium backdrop-blur-sm">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 4 1.5 9 6 14M12 4l4.5 5L12 14" />
                </svg>
              </div>
            </div>

            <span className="pointer-events-none absolute bottom-4 left-4 bg-black/70 px-2.5 py-1 text-xs text-white backdrop-blur-sm">
              {BEFORE.label}
            </span>
            <span className="pointer-events-none absolute right-4 bottom-4 bg-white px-2.5 py-1 text-xs font-medium text-black">
              {AFTER.label}
            </span>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(pos)}
              onChange={(e) => {
                stopHint();
                setPos(Number(e.target.value));
              }}
              aria-label="Compară GA-2100 de fabrică cu Nightfall Edition"
              className="peer sr-only"
            />
            <div className="pointer-events-none absolute inset-0 ring-2 ring-inset ring-white opacity-0 peer-focus-visible:opacity-100" />
          </div>
        </div>

        <figure className="lg:order-3 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-end">
          <blockquote className="relative font-(family-name:--font-display) text-[clamp(1.75rem,2.6vw,2.4rem)] font-medium leading-[1.12] text-white">
            <span aria-hidden className="absolute top-[-0.05em] left-[-0.55em] text-sodium">
              „
            </span>
            {QUOTE.text}
            <span aria-hidden className="text-sodium">”</span>
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-sm text-white/50">
            <span aria-hidden className="h-px w-8 bg-sodium" />
            <span>
              <span className="text-white">{QUOTE.author}</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}