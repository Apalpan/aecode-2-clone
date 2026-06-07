import { PARTNERS } from "@/lib/content";
import { Reveal } from "./ui/Reveal";

export function PartnersSection() {
  // Duplicamos la lista para un marquee continuo.
  const row = [...PARTNERS.logos, ...PARTNERS.logos];

  return (
    <section id="partners" className="relative py-16 sm:py-20">
      <div className="container-ae">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow mx-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-ae-cyan shadow-glow-cyan" />
            {PARTNERS.eyebrow}
          </span>
          <h2 className="mt-4 text-pretty text-xl font-bold text-ae-text sm:text-2xl">
            {PARTNERS.title}
          </h2>
        </Reveal>
      </div>

      {/* Logo wall en marquee */}
      <div className="relative mt-10 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex h-16 min-w-[180px] items-center justify-center rounded-ae-lg border border-white/[0.06] bg-ae-surface/40 px-6"
            >
              <span className="font-label text-sm font-semibold uppercase tracking-[0.12em] text-ae-soft">
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
