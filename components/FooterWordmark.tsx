"use client";

/**
 * "OFF HOUR"-ul urias din footer. Cand ajungi jos, literele urca pe rand din marginea
 * de jos a paginii (footer-ul are overflow-hidden, deci el e masca).
 * O singura data. Merge si la refresh / link direct, pentru ca foloseste IntersectionObserver.
 */

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function FooterWordmark({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-wm-char]", { yPercent: 100 });
        gsap.set(el, { autoAlpha: 1 });

        const tl = gsap.timeline({ paused: true });
        tl.to("[data-wm-char]", {
          yPercent: 0,
          duration: 1.4,
          ease: "expo.out",
          stagger: { each: 0.07, from: "center" },
        });

        const io = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            tl.play();
            io.disconnect();
          },
          { threshold: 0.4 },
        );
        io.observe(el);
        return () => io.disconnect();
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });
    },
    { scope: root },
  );

  return (
    <p
      ref={root}
      aria-hidden
      className="invisible -mb-[0.04em] select-none whitespace-nowrap text-center font-[family-name:var(--font-display)] text-[25vw] font-bold uppercase leading-[0.8] tracking-tight text-white/[0.07]"
    >
      {text.split("").map((ch, i) => (
        <span key={i} data-wm-char className="inline-block">
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
    </p>
  );
}