"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow="FAQ"
          title="Preguntas frecuentes"
          subtitle="Todo lo que necesitas saber antes de unirte a AECODE."
        />

        <Reveal className="mx-auto mt-12 max-w-3xl">
          <div className="divide-y divide-white/[0.06] overflow-hidden rounded-ae-xl border border-white/[0.07] bg-ae-surface/40">
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={faq.q}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] sm:px-6"
                    >
                      <span className="text-[15px] font-semibold text-ae-text">
                        {faq.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-transform duration-300",
                          isOpen && "rotate-45 border-ae-violet/40 bg-ae-violet/15",
                        )}
                      >
                        <Plus className="h-4 w-4 text-ae-lavender" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-ae-muted sm:px-6">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
