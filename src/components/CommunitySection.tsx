"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { COMMUNITY } from "@/lib/content";
import { asset } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function CommunitySection() {
  const reduce = useReducedMotion();
  const nodes = COMMUNITY.nodes;

  return (
    <section id="comunidad" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow={COMMUNITY.eyebrow}
          title={
            <>
              El corazón de AECODE es la{" "}
              <span className="text-gradient">comunidad.</span>
            </>
          }
          subtitle={COMMUNITY.subtitle}
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          {/* Red de nodos */}
          <Reveal direction="right">
            <div className="relative mx-auto aspect-square w-full max-w-[440px]">
              {/* Líneas conectoras */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 100"
                aria-hidden
              >
                {nodes.map((_, i) => {
                  const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
                  const x = 50 + 40 * Math.cos(angle);
                  const y = 50 + 40 * Math.sin(angle);
                  return (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="url(#lineGrad)"
                      strokeWidth="0.4"
                    />
                  );
                })}
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#18C8FF" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="#6D12E3" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Anillo rotatorio */}
              <div
                className={`absolute inset-[8%] rounded-full border border-dashed border-ae-border/20 ${
                  reduce ? "" : "animate-spin-slower"
                }`}
              />

              {/* Centro AECODE */}
              <motion.div
                className="absolute left-1/2 top-1/2 z-10 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ae-cyan/30 bg-ae-surface-raised shadow-glow"
                animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src={asset("/brand/aecode-isotipo.png")}
                  alt="AECODE"
                  width={56}
                  height={56}
                  className="h-12 w-12 object-contain"
                />
              </motion.div>

              {/* Nodos — posicionados sobre el mismo radio (40%) que las líneas */}
              {nodes.map((node, i) => {
                const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
                const left = 50 + 40 * Math.cos(angle);
                const top = 50 + 40 * Math.sin(angle);
                return (
                  <div
                    key={node}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-ae-surface/90 px-3 py-1.5 text-xs font-semibold text-ae-text shadow-card backdrop-blur-sm"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    {node}
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Roles + mascota */}
          <Reveal direction="left">
            <div>
              <p className="text-lg text-ae-muted">
                Una comunidad para{" "}
                <span className="font-semibold text-ae-text">
                  aprender, conectar y crecer
                </span>
                . Personas reales del sector AEC compartiendo criterio, proyectos y
                oportunidades.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {COMMUNITY.roles.map((role) => (
                  <span
                    key={role}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm font-medium text-ae-text"
                  >
                    {role}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4 rounded-ae-xl border border-ae-green/20 bg-ae-green/[0.05] p-5">
                <Image
                  src={asset("/brand/community-mascot.png")}
                  alt="Mascota de comunidad AECODE"
                  width={88}
                  height={88}
                  className="h-20 w-20 shrink-0 object-contain"
                />
                <div>
                  <div className="text-sm font-bold text-ae-text">
                    +85.000 profesionales ya forman parte
                  </div>
                  <p className="mt-1 text-sm text-ae-muted">
                    Estudiantes, expertos y empresas en 12 países de Latinoamérica.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
