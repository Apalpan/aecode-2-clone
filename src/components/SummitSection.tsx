import { CalendarDays, ArrowRight, Sparkles } from "lucide-react";
import { SUMMIT } from "@/lib/content";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

export function SummitSection() {
  return (
    <section id="summit" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <Reveal>
          <div className="relative overflow-hidden rounded-ae-2xl border border-white/[0.08] bg-ae-bg-abyss px-6 py-12 sm:px-12 sm:py-16">
            {/* Atmósfera épica */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-ae-purple/30 blur-[110px]" />
              <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-ae-blue/25 blur-[120px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(24,200,255,0.12),transparent_55%)]" />
            </div>

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="eyebrow">
                  <CalendarDays className="h-3.5 w-3.5 text-ae-cyan" />
                  {SUMMIT.eyebrow}
                </span>
                <h2 className="mt-5 text-balance text-3xl font-extrabold leading-[1.1] sm:text-4xl md:text-5xl">
                  El evento donde la construcción{" "}
                  <span className="text-gradient">conoce la IA.</span>
                </h2>
                <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-ae-muted sm:text-lg">
                  {SUMMIT.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="#contacto" variant="primary">
                    {SUMMIT.primaryCta}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="#contacto" variant="secondary">
                    {SUMMIT.secondaryCta}
                  </Button>
                </div>

                <div className="mt-10 flex flex-wrap gap-8">
                  {SUMMIT.stats.map((s) => (
                    <div key={s.label}>
                      <div className="bg-ae-tech bg-clip-text text-3xl font-extrabold text-transparent">
                        {s.value}
                      </div>
                      <div className="text-sm text-ae-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              <div className="rounded-ae-xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-sm">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
                  <Sparkles className="h-4 w-4 text-ae-cyan" />
                  La experiencia Summit
                </div>
                <ul className="grid gap-3">
                  {SUMMIT.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-3 rounded-ae border border-white/[0.05] bg-ae-bg/30 px-3.5 py-2.5 text-sm text-ae-text"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-ae-cyan shadow-glow-cyan" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
