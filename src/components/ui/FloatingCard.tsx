"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type FloatingCardProps = {
  children: ReactNode;
  className?: string;
  /** Retardo y duración para escalonar el flotado entre tarjetas. */
  delay?: number;
  amplitude?: number;
};

/** Tarjeta de cristal que flota suavemente — para términos del hero (BIM, IA…). */
export function FloatingCard({
  children,
  className,
  delay = 0,
  amplitude = 10,
}: FloatingCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(
        "glass rounded-ae-lg px-4 py-2.5 text-sm font-semibold text-ae-text shadow-card",
        className,
      )}
      animate={reduce ? undefined : { y: [0, -amplitude, 0] }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
