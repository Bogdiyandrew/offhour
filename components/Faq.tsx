import { getTranslations } from "next-intl/server";

export default async function Faq() {
  const t = await getTranslations("Faq");
  const items = t.raw("items") as { q: string; a: string[] }[];

  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/10 bg-zinc-950 py-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <h2 className="font-(family-name:--font-display) text-[clamp(2.75rem,5.5vw,4.75rem)] font-bold uppercase leading-[0.92] tracking-tight text-white lg:col-span-4">
          {t("heading")}
        </h2>

        <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
          {items.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-base font-medium text-white outline-none focus-visible:underline [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="shrink-0 text-2xl font-light leading-none text-white/50 transition group-open:rotate-45 group-open:text-sodium"
                >
                  +
                </span>
              </summary>
              <div className="-mt-1 max-w-[62ch] space-y-3 pb-6 text-sm leading-relaxed text-white/60">
                {f.a.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}