"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import SiteLink from "@/components/SiteLink";
import Logo from "@/components/Logo";
import { INSTAGRAM } from "@/lib/site";

const ORDER = INSTAGRAM;

type Item = { href: string; label: string };

export default function Header() {
  const t = useTranslations("Header");
  const tNav = useTranslations("Nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const lenis = useLenis();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const navLeft: Item[] = [
    { href: "/#colectie", label: tNav("colectie") },
    { href: "/despre", label: tNav("despre") },
    { href: "/contact", label: tNav("contact") },
  ];
  const navRight: Item[] = [
    { href: "/#atelier", label: tNav("atelier") },
    { href: "/#faq", label: tNav("faq") },
  ];
  const navAll = [...navLeft, ...navRight];

  const switchLocale = (nextLocale: "ro" | "en") => {
    if (nextLocale === locale) return;
    router.replace(pathname, { locale: nextLocale });
  };

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 400) {
        setHidden(false);
        last = y;
        return;
      }
      const diff = y - last;
      if (Math.abs(diff) < 8) return;
      setHidden(diff > 0);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setSection(null);
    if (pathname !== "/") return;
    const sectionIds = ["colectie", "atelier", "faq"];
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting);
        if (vis.length) setSection(vis[0].target.id);
        else if (window.scrollY < window.innerHeight * 0.5) setSection(null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const isActive = (href: string) =>
    href.startsWith("/#") ? pathname === "/" && section === href.slice(2) : pathname === href;

  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-[translate,background-color,border-color] duration-500 ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          solid
            ? "border-b border-white/10 bg-black/75 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/70 to-transparent transition-opacity duration-500 ${solid ? "opacity-0" : "opacity-100"}`}
        />
        <div className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
          <nav aria-label={t("navLeftAria")} className="hidden lg:block">
            <NavList items={navLeft} isActive={isActive} reduce={reduce} />
          </nav>

          <SiteLink
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 justify-self-center outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-black"
            aria-label={t("logoAria")}
          >
            <Logo className="h-7 w-auto text-white" />
            <span
              aria-hidden
              className="whitespace-nowrap font-[family-name:var(--font-display)] text-[1.75rem] font-bold uppercase leading-none tracking-tight text-white"
            >
              Off Hour
            </span>
          </SiteLink>

          <div className="flex items-center justify-end gap-3">
            <nav aria-label={t("navRightAria")} className="hidden lg:block">
              <NavList items={navRight} isActive={isActive} reduce={reduce} />
            </nav>

            {/* Switcher RO / EN */}
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] lg:ml-2">
              <button
                type="button"
                onClick={() => switchLocale("ro")}
                aria-pressed={locale === "ro"}
                className={`cursor-pointer transition ${
                  locale === "ro" ? "text-sodium" : "text-white/50 hover:text-white"
                }`}
              >
                RO
              </button>
              <span aria-hidden className="text-white/25">/</span>
              <button
                type="button"
                onClick={() => switchLocale("en")}
                aria-pressed={locale === "en"}
                className={`cursor-pointer transition ${
                  locale === "en" ? "text-sodium" : "text-white/50 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={ORDER}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden border border-white/30 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex lg:ml-2"
            >
              {t("orderDesktop")}
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("closeMenuAria") : t("openMenuAria")}
              className="relative flex h-11 w-11 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-white lg:hidden"
            >
              <span
                className={`absolute h-px w-6 bg-white transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[4px]"}`}
              />
              <span
                className={`absolute h-px w-6 bg-white transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[4px]"}`}
              />
            </button>
          </div>
        </div>
      </header>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                className="fixed inset-0 z-40 flex flex-col bg-black px-6 pb-10 pt-28 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.25 }}
              >
                <nav aria-label={t("mobileNavAria")}>
                  <ul className="divide-y divide-white/10 border-y border-white/10">
                    {navAll.map((n, i) => (
                      <motion.li
                        key={n.href}
                        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: reduce ? 0 : 0.05 + i * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <SiteLink
                          href={n.href}
                          onClick={() => setOpen(false)}
                          className={`block py-4 font-[family-name:var(--font-display)] text-[2.75rem] font-bold uppercase leading-none tracking-tight outline-none focus-visible:underline ${
                            isActive(n.href) ? "text-white" : "text-white/45"
                          }`}
                        >
                          {n.label}
                        </SiteLink>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-auto space-y-4">
                  <div className="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.25em]">
                    <button
                      type="button"
                      onClick={() => {
                        switchLocale("ro");
                        setOpen(false);
                      }}
                      className={locale === "ro" ? "text-sodium" : "text-white/50"}
                    >
                      Română (RO)
                    </button>
                    <span className="text-white/25">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        switchLocale("en");
                        setOpen(false);
                      }}
                      className={locale === "en" ? "text-sodium" : "text-white/50"}
                    >
                      English (EN)
                    </button>
                  </div>

                  <a
                    href={ORDER}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex justify-center border border-white bg-white px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-black"
                  >
                    {t("orderMobile")}
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function NavList({
  items,
  isActive,
  reduce,
}: {
  items: Item[];
  isActive: (href: string) => boolean;
  reduce: boolean | null;
}) {
  return (
    <ul className="flex items-center gap-1">
      {items.map((n) => {
        const active = isActive(n.href);
        return (
          <li key={n.href} className="relative">
            <SiteLink
              href={n.href}
              aria-current={active ? "page" : undefined}
              className={`block whitespace-nowrap px-4 py-2 text-sm outline-none transition-colors focus-visible:text-white focus-visible:underline ${
                active ? "text-white" : "text-white/80 hover:text-white"
              }`}
            >
              {n.label}
            </SiteLink>
            {active && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-sodium"
                transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}