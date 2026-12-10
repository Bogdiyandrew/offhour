/**
 * Pagina "Despre noi" (/despre).
 * Textul porneste de la ce e adevarat: primul ceas a fost facut pentru tine, in Pitesti.
 * Schimba orice fraza care nu suna a tine.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SiteLink from "@/components/SiteLink";
import { CITY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Despre noi",
    alternates: { canonical: "/despre" },
  description: `Off Hour a început cu un singur G-Shock, făcut pentru uz propriu, în ${CITY}. Acum fiecare ceas e montat de mână, unul câte unul.`,
};

const STEPS = [
  {
    title: "Baza e un Casio adevărat",
    body: "Pornesc de la un G-Shock GA-2100 cumpărat nou, cu cutie și acte. Modulul și capacul din spate rămân exact cum au ieșit din fabrică.",
  },
  {
    title: "Restul îl schimb eu",
    body: "Carcasa și brățara din rășină pleacă, în locul lor vin oțel inoxidabil cu finisaj frosted și un cadran fără logo.",
  },
  {
    title: "Pleacă doar dacă l-aș purta eu",
    body: "Verific fiecare buton și fiecare funcție înainte să-l împachetez. Dacă îmi spui cât are încheietura ta, scurtez brățara înainte să-l trimit. Dacă nu, primești în cutie o șurubelniță și o scurtezi singur în două minute.",
  },
];

export default function DesprePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main>
        {/* Deschidere */}
        <section className="relative isolate overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-32">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_55%_at_80%_30%,rgba(255,178,36,0.09),transparent_70%)]" />
          </div>

          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-6 lg:pt-6">
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.35em] text-white/60">
                Despre noi · {CITY}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-tight">
                Am început
                <span className="mt-[0.12em] block text-white/40">cu unul pentru mine.</span>
              </h1>
              <div className="mt-10 max-w-[56ch] space-y-5 text-base leading-relaxed text-white/75">
                <p>
                  Primul Off Hour nu era de vânzare. Voiam un G-Shock care să arate altfel decât
                  cele din vitrină, așa că am luat un GA-2100, l-am desfăcut și l-am montat într-o
                  carcasă de oțel.
                </p>
                <p>
                  Când oamenii au început să mă întrebe de unde îl am, am înțeles că nu sunt singurul
                  care vrea așa ceva. Acum le fac și pentru alții.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative aspect-[4/5] overflow-hidden ring-1 ring-white/10">
                <Image
                  src="/nightfall/02-pe-mana.jpg"
                  alt="Nightfall Edition purtat la mână, în mașină, seara"
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Ce inseamna numele */}
        <section className="border-t border-white/10 py-20 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.92] tracking-tight lg:col-span-5">
              De ce
              <span className="mt-[0.12em] block text-sodium">Off Hour</span>
            </h2>
            <div className="max-w-[56ch] space-y-5 text-base leading-relaxed text-white/75 lg:col-span-6 lg:col-start-7 lg:pt-3">
              <p>
                „Off hours” înseamnă orele de după program. Ziua de muncă aparține altcuiva, dar timpul de după ea e singurul care e cu adevărat al tău: drumul spre casă, o ieșire în oraș, o tură cu mașina noaptea...
              </p>
              <p>
                Ceasurile astea sunt făcute pentru orele alea. Nu ca să afli cât e ceasul, pentru
                asta ai telefonul, ci ca să porți ceva ales de tine.
              </p>
            </div>
          </div>
        </section>

        {/* Cum lucrez */}
        <section className="border-t border-white/10 py-20 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,5vw,4.25rem)] font-bold uppercase leading-[0.92] tracking-tight">
              Cum lucrez
            </h2>
            <ol className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
              {STEPS.map((s, i) => (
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
              Vezi Nightfall Edition
            </SiteLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}