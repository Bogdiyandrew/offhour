import SiteLink from "@/components/SiteLink";
import FooterWordmark from "@/components/FooterWordmark";
import { HANDLE, INSTAGRAM, NAV, TIKTOK } from "@/lib/site";

const SOCIAL = [
  { href: INSTAGRAM, label: "Instagram" },
  { href: TIKTOK, label: "TikTok" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-black">
      <div className="mx-auto max-w-7xl px-6 pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <nav aria-label="Secțiuni" className="lg:col-span-4">
            <ul className="space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.href}>
                  <SiteLink
                    href={n.href}
                    className="text-white/60 transition hover:text-white focus-visible:text-white focus-visible:underline"
                  >
                    {n.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="space-y-3 text-sm lg:col-span-4">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 transition hover:text-white focus-visible:text-white focus-visible:underline"
                >
                  {s.label} · {HANDLE}
                </a>
              </li>
            ))}
          </ul>

          <p className="max-w-[46ch] text-xs leading-relaxed text-white/40 sm:col-span-2 lg:col-span-4">
            Ceasurile Off Hour folosesc module Casio G-Shock originale, cu carcasă, brățară și
            cadran aftermarket. Off Hour nu este afiliat și nu este aprobat de Casio. G-Shock
            este marcă înregistrată Casio Computer Co., Ltd.
          </p>
        </div>

        <div className="mt-16 border-t border-white/10 py-6 text-xs text-white/40">
          <span>© 2026 Off Hour</span>
        </div>
      </div>

      {/* Numele brandului, cat tot ecranul, taiat jos. Literele urca cand ajungi aici. */}
      <FooterWordmark text="Off Hour" />
    </footer>
  );
}