import { ArrowRight, Users } from "lucide-react";
import { HERO, HERO_METRICS } from "@/lib/content";
import { Button } from "./ui/Button";
import { GlowOrb } from "./ui/GlowOrb";
import { FloatingCard } from "./ui/FloatingCard";
import { MetricCard } from "./ui/MetricCard";

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      {/* Fondos: grid sutil + glows de marca */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(124,126,223,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(124,126,223,0.05)_1px,transparent_1px)] bg-[size:48px_48px] mask-fade-b opacity-60" />
        <div className="absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-ae-primary/25 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-ae-cyan/15 blur-[120px]" />
      </div>

      <div className="container-ae grid items-center gap-12 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-28">
        {/* Columna de texto — entrada por CSS (visible sin depender de JS) */}
        <div>
          <span className="eyebrow reveal-up">
            <span className="h-1.5 w-1.5 rounded-full bg-ae-cyan shadow-glow-cyan" />
            {HERO.eyebrow}
          </span>

          <h1
            className="reveal-up mt-5 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[58px]"
            style={{ animationDelay: "0.08s" }}
          >
            {HERO.title[0]} <span className="text-gradient">{HERO.title[1]}</span>
          </h1>

          <p
            className="reveal-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-ae-muted sm:text-lg"
            style={{ animationDelay: "0.16s" }}
          >
            {HERO.subtitle}
          </p>

          <div
            className="reveal-up mt-8 flex flex-wrap gap-3"
            style={{ animationDelay: "0.24s" }}
          >
            <Button href="#training" variant="primary">
              {HERO.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#comunidad" variant="secondary">
              <Users className="h-4 w-4" />
              {HERO.secondaryCta}
            </Button>
          </div>

          <div
            className="reveal-up mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
            style={{ animationDelay: "0.32s" }}
          >
            {HERO_METRICS.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
        </div>

        {/* Columna visual: orbe IA + tags flotantes (decorativo, JS opcional) */}
        <div className="relative">
          <GlowOrb />

          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <FloatingCard delay={0} className="absolute left-0 top-6">
              <span className="mr-1.5 text-ae-cyan">◆</span> BIM
            </FloatingCard>
            <FloatingCard delay={1.2} className="absolute right-0 top-20">
              <span className="mr-1.5 text-ae-violet">◆</span> IA aplicada
            </FloatingCard>
            <FloatingCard delay={0.6} className="absolute -left-2 bottom-24">
              <span className="mr-1.5 text-ae-green">◆</span> VDC
            </FloatingCard>
            <FloatingCard delay={1.8} className="absolute bottom-6 right-2">
              <span className="mr-1.5 text-ae-blue">◆</span> Automatización
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
}
