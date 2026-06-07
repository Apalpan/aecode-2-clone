"use client";

import { ECOSYSTEM } from "@/lib/content";
import { SectionHeading } from "./ui/SectionHeading";
import { FeatureCard } from "./ui/FeatureCard";
import { Reveal } from "./ui/Reveal";

export function EcosystemSection() {
  return (
    <section id="ecosistema" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow="El ecosistema"
          title={
            <>
              Un ecosistema diseñado para la{" "}
              <span className="text-gradient">ingeniería moderna</span>
            </>
          }
          subtitle="Seis piezas conectadas para que aprendas, apliques y crezcas en el sector AEC con inteligencia artificial."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.05} className="h-full">
              <FeatureCard {...feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
