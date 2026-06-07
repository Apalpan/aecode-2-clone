"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { asset } from "@/lib/utils";

/**
 * Núcleo IA del hero: orbe futurista con anillos orbitales, nodos de red
 * y AECODITO (mascota) flotando en el centro.
 */
export function GlowOrb() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      {/* Halo de fondo */}
      <div className="absolute inset-0 rounded-full bg-ae-tech opacity-25 blur-3xl" />

      {/* Anillos orbitales */}
      <div className="absolute inset-[6%] rounded-full border border-ae-border/25" />
      <div
        className={`absolute inset-[6%] rounded-full border border-dashed border-ae-cyan/20 ${
          reduce ? "" : "animate-spin-slow"
        }`}
      />
      <div
        className={`absolute inset-[20%] rounded-full border border-ae-violet/25 ${
          reduce ? "" : "animate-spin-slower"
        }`}
      />

      {/* Nodos en órbita */}
      {!reduce && (
        <div className="absolute inset-[6%] animate-spin-slow">
          {ORBIT_NODES.map((n, i) => (
            <span
              key={i}
              className="absolute h-2.5 w-2.5 rounded-full bg-ae-cyan-bright shadow-glow-cyan"
              style={{
                top: `${50 - 50 * Math.cos((n * Math.PI) / 180)}%`,
                left: `${50 + 50 * Math.sin((n * Math.PI) / 180)}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
        </div>
      )}

      {/* Núcleo de cristal */}
      <div className="absolute inset-[24%] rounded-full border border-white/10 bg-gradient-to-br from-ae-surface-raised/80 to-ae-bg-deep/90 backdrop-blur-md shadow-glow" />
      <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(53,230,247,0.35),transparent_55%)]" />

      {/* Mascota AECODITO */}
      <motion.div
        className="absolute inset-[26%] grid place-items-center"
        animate={reduce ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={asset("/brand/aecodito.png")}
          alt="AECODITO, el asistente de IA de AECODE"
          width={260}
          height={260}
          priority
          className="h-auto w-[78%] drop-shadow-[0_18px_40px_rgba(24,200,255,0.25)]"
        />
      </motion.div>

      {/* Pulso de energía inferior */}
      <div className="absolute inset-x-[28%] bottom-[16%] h-10 rounded-full bg-ae-cyan/30 blur-2xl animate-pulse-glow" />
    </div>
  );
}

const ORBIT_NODES = [0, 72, 144, 216, 288];
