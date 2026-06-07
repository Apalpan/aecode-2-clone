import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import { TALENT } from "@/lib/content";
import { asset } from "@/lib/utils";
import { Button } from "./ui/Button";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function TalentSection() {
  return (
    <section
      id="talento"
      className="relative overflow-hidden border-y border-white/[0.06] bg-ae-bg-deep py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-20 top-10 h-72 w-72 rounded-full bg-ae-green/15 blur-[120px]" />
        <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-ae-violet/20 blur-[120px]" />
      </div>

      <div className="container-ae">
        <SectionHeading
          eyebrow={TALENT.eyebrow}
          title={TALENT.title}
          subtitle={TALENT.subtitle}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Pasos */}
          <div className="grid gap-4 sm:grid-cols-3">
            {TALENT.steps.map((s, i) => (
              <Reveal key={s.step} delay={i * 0.07} className="h-full">
                <div className="relative flex h-full flex-col gap-3 rounded-ae-xl border border-white/[0.07] bg-ae-surface/50 p-6">
                  <span className="font-label text-3xl font-bold text-ae-violet/40">
                    {s.step}
                  </span>
                  <h3 className="text-base font-bold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-ae-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Beneficios + CTA + mascota */}
          <Reveal direction="left">
            <div className="flex h-full flex-col rounded-ae-xl border border-ae-green/20 bg-ae-green/[0.04] p-7">
              <div className="flex items-center gap-3">
                <Image
                  src={asset("/brand/aecodito-footer.png")}
                  alt=""
                  width={56}
                  height={56}
                  className="h-12 w-12 object-contain"
                />
                <h3 className="text-lg font-bold">Lo que incluye</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {TALENT.perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-ae-text">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ae-green/20">
                      <Check className="h-3 w-3 text-ae-green" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3 pt-7">
                <Button href="#contacto" variant="success">
                  {TALENT.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#faq" variant="ghost" size="md">
                  {TALENT.secondaryCta}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
