import { Check, X } from "lucide-react";
import { PROBLEM } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function ProblemSection() {
  return (
    <section id="problema" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow={PROBLEM.eyebrow}
          title={PROBLEM.title}
          subtitle={PROBLEM.intro}
        />

        {/* Pilares */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PROBLEM.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-ae-xl border border-white/[0.07] bg-ae-surface/50 p-6">
                <div className="grid h-11 w-11 place-items-center rounded-ae border border-ae-violet/40 bg-ae-violet/15">
                  <p.icon className="h-5 w-5 text-ae-lavender" strokeWidth={1.8} />
                </div>
                <h3 className="text-base font-bold">{p.title}</h3>
                <p className="text-sm leading-relaxed text-ae-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Antes / Después */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Reveal direction="right">
            <div className="h-full rounded-ae-xl border border-ae-danger/20 bg-ae-danger/[0.04] p-7">
              <h3 className="font-label text-sm font-bold uppercase tracking-[0.16em] text-ae-danger/90">
                {PROBLEM.before.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {PROBLEM.before.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ae-muted">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ae-danger/15">
                      <X className="h-3 w-3 text-ae-danger" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="relative h-full overflow-hidden rounded-ae-xl border border-ae-green/25 bg-ae-green/[0.05] p-7">
              <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-ae-green/20 blur-2xl" />
              <h3 className="font-label text-sm font-bold uppercase tracking-[0.16em] text-ae-green">
                {PROBLEM.after.title}
              </h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {PROBLEM.after.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ae-text">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ae-green/20">
                      <Check className="h-3 w-3 text-ae-green" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
