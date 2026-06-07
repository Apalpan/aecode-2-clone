import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const tagStyle: Record<string, string> = {
  Alumno: "bg-ae-violet/15 text-ae-lavender",
  Embajador: "bg-ae-cyan/15 text-ae-cyan",
  Instructor: "bg-ae-blue/15 text-ae-blue",
  Partner: "bg-ae-green/15 text-ae-green",
};

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dice la comunidad AECODE."
          subtitle="Profesionales, alumnos, instructores y empresas que ya aplican IA con criterio."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.06} className="h-full">
              <figure className="flex h-full flex-col rounded-ae-xl border border-white/[0.07] bg-ae-surface/60 p-6">
                <Quote className="h-7 w-7 text-ae-violet/50" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ae-text">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ae-tech text-sm font-bold text-white">
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold">{t.name}</div>
                    <div className="truncate text-xs text-ae-muted">{t.role}</div>
                  </div>
                  <span
                    className={cn(
                      "ml-auto shrink-0 rounded-full px-2.5 py-0.5 font-label text-[10px] font-bold uppercase tracking-wide",
                      tagStyle[t.tag],
                    )}
                  >
                    {t.tag}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
