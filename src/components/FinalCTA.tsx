import { ArrowRight } from "lucide-react";
import { FINAL_CTA } from "@/lib/content";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

export function FinalCTA() {
  return (
    <section id="contacto" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <Reveal>
          <div className="relative overflow-hidden rounded-ae-2xl border border-white/[0.08] bg-gradient-to-br from-ae-surface-raised to-ae-bg-deep px-6 py-14 text-center sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-0 h-64 w-[120%] -translate-x-1/2 rounded-full bg-ae-primary/25 blur-[110px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_140%,rgba(24,200,255,0.18),transparent_55%)]" />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-extrabold leading-[1.1] sm:text-4xl md:text-[44px]">
                La ingeniería moderna no se aprende{" "}
                <span className="text-gradient">mirando desde fuera.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-ae-muted sm:text-lg">
                {FINAL_CTA.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="#contacto" variant="primary">
                  {FINAL_CTA.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href="#training" variant="secondary">
                  {FINAL_CTA.secondaryCta}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
