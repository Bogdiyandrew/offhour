/**
 * Pagina "Contact" (/contact).
 * Canalele vin din lib/site.ts. Emailul apare doar cand completezi EMAIL acolo.
 * Livrarea si plata trebuie sa spuna acelasi lucru ca FAQ-ul si pagina de produs.
 */

import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CITY, EMAIL, HANDLE, INSTAGRAM, TIKTOK } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Comenzi și întrebări despre ceasurile Off Hour, pe Instagram sau TikTok.",
};

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <g fill="none">
      <rect width="17" height="17" x="3.5" y="3.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" rx="5.5" />
      <circle cx="12" cy="12" r="3.606" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      <circle cx="16.894" cy="7.106" r="1.03" fill="currentColor" />
    </g>
  </svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"
    />
  </svg>
);

const TOPICS = [
  {
    eyebrow: "Comandă sau rezervare",
    body: "Spune-mi ce model vrei și, dacă știi, circumferința încheieturii, ca să scurtez brățara dinainte. Dacă nu, primești o șurubelniță în cutie și o reglezi singur. Îți trimit poze sau video cu ceasul înainte să plece prin curier.",
  },
  {
    eyebrow: "O altă configurație",
    body: "Cadranul, limbile cu lumen, carcasa și brățara se pot combina și altfel pe baza GA-2100. Scrie-mi pe scurt ce ai în minte și îți spun ce piese pot aduce.",
  },
  {
    eyebrow: "Ceva nu e în regulă",
    body: "Dacă vreodată ceva nu funcționează cum trebuie la ceas, spune-mi. Caut piesa, îl repar sau îl reconstruiesc de la zero. Nu există termen limită pentru asta.",
  },
];

type Channel = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  value: string;
  href: string;
  note?: string;
  primary: boolean;
};

const CHANNELS: Channel[] = [
  {
    id: "instagram",
    label: "Instagram",
    icon: <InstagramIcon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />,
    value: HANDLE,
    href: INSTAGRAM,
    primary: true,
  },
  {
    id: "tiktok",
    label: "TikTok",
    icon: <TikTokIcon className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden />,
    value: HANDLE,
    href: TIKTOK,
    primary: false,
  },
  ...(EMAIL
    ? [
        {
          id: "email",
          label: "Email",
          value: EMAIL,
          href: `mailto:${EMAIL}`,
          note: "Pentru orice nu încape într-un mesaj.",
          primary: false,
        },
      ]
    : []),
];

// Detaliile de jos. Un rand = o eticheta + unul sau mai multe randuri de text.
const DETAILS: { label: string; lines: string[] }[] = [
  { label: "Atelier", lines: [`${CITY}, România`] },
  {
    label: "Livrare",
    lines: [
      "România: Sameday, în toată țara, 1–3 zile lucrătoare",
      "Uniunea Europeană: curier internațional, costul depinde de țară",
    ],
  },
  {
    label: "Plată",
    lines: [
      "România: 50 lei avans, restul la livrare",
      "Uniunea Europeană: integral înainte, prin transfer bancar sau Revolut",
    ],
  },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Header />
      <main className="relative isolate flex-1 overflow-hidden pt-36 pb-20 lg:pt-44 lg:pb-32">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_15%_35%,rgba(255,178,36,0.08),transparent_70%)]" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* Coloana stângă: Intro + Triere */}
          <div className="lg:col-span-5">
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,7vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-tight">
              Scrie-mi
              <span className="mt-[0.12em] block text-white/40">direct.</span>
            </h1>

            <p className="mt-6 text-sm leading-relaxed text-white/60">
              Pentru orice problemă, scrie-mi pe TikTok sau pe Instagram și îți voi răspunde în cel mai scurt timp.
            </p>

            <div className="mt-12">
              <p className="text-[11px] uppercase tracking-[0.25em] text-white/40">
                Despre ce îmi scrii
              </p>
              <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
                {TOPICS.map((topic) => (
                  <div key={topic.eyebrow} className="py-5">
                    <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                      {topic.eyebrow}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                      {topic.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Coloana dreaptă: Canale directe + Detalii livrare */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:col-start-7 lg:pt-4">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {CHANNELS.map((c) => (
                <li key={c.id}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-6 py-8 outline-none focus-visible:bg-white/5"
                  >
                    <span>
                      {!c.icon && (
                        <span className="mb-3 block text-xs uppercase tracking-[0.25em] text-white/50">
                          {c.label}
                        </span>
                      )}
                      <span
                        className={`flex items-center gap-3.5 font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-none transition-colors sm:gap-4 ${
                          c.primary ? "text-sodium" : "text-white group-hover:text-sodium"
                        }`}
                      >
                        {c.icon && (
                          <>
                            <span className="shrink-0">{c.icon}</span>
                            <span className="sr-only">{c.label}</span>
                          </>
                        )}
                        <span>{c.value}</span>
                      </span>
                      {c.note && (
                        <span className="mt-3 block max-w-[46ch] text-sm text-white/60">
                          {c.note}
                        </span>
                      )}
                    </span>
                    <svg
                      aria-hidden
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      className="shrink-0 text-white/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    >
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>

            <dl className="mt-12 divide-y divide-white/10 border-y border-white/10 text-sm">
              {DETAILS.map((d) => (
                <div key={d.label} className="grid grid-cols-[6rem_1fr] gap-4 py-4 sm:grid-cols-[8rem_1fr]">
                  <dt className="text-white/50">{d.label}</dt>
                  <dd className="space-y-1.5">
                    {d.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}