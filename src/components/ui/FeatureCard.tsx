"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Feature } from "@/lib/content";
import { ACCENT, cn } from "@/lib/utils";

export function FeatureCard({ icon: Icon, title, description, cta, href, accent }: Feature) {
  const a = ACCENT[accent];
  return (
    <motion.a
      href={href}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "group relative flex h-full flex-col gap-4 overflow-hidden rounded-ae-xl border border-white/[0.07] bg-ae-surface/60 p-6 backdrop-blur-sm transition-colors",
        "hover:border-white/15",
      )}
    >
      {/* glow de fondo en hover */}
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
          a.ring,
        )}
      />

      <div
        className={cn(
          "relative grid h-12 w-12 place-items-center rounded-ae border",
          a.bg,
          a.border,
        )}
      >
        <Icon className={cn("h-6 w-6", a.text)} strokeWidth={1.8} />
      </div>

      <div className="relative space-y-2">
        <h3 className="text-lg font-bold text-ae-text">{title}</h3>
        <p className="text-sm leading-relaxed text-ae-muted">{description}</p>
      </div>

      <span
        className={cn(
          "relative mt-auto inline-flex items-center gap-1 text-sm font-semibold transition-transform group-hover:translate-x-0.5",
          a.text,
        )}
      >
        {cta}
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.a>
  );
}
