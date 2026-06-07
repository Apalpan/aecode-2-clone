import { Clock, Signal, MonitorPlay, ArrowUpRight } from "lucide-react";
import { TRAINING } from "@/lib/content";
import { ACCENT, cn } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const badgeStyle: Record<string, string> = {
  Aplicado: "bg-ae-cyan/15 text-ae-cyan border-ae-cyan/30",
  Certificado: "bg-ae-violet/15 text-ae-lavender border-ae-violet/30",
  Nuevo: "bg-ae-green/15 text-ae-green border-ae-green/30",
};

export function TrainingSection() {
  return (
    <section id="training" className="relative py-20 sm:py-28">
      <div className="container-ae">
        <SectionHeading
          eyebrow="Training"
          title="Aprende habilidades que sí se aplican en proyectos reales."
          subtitle="Programas con proyecto aplicado, certificación y nivel claro. De la teoría a la obra."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRAINING.map((course, i) => {
            const a = ACCENT[course.accent];
            return (
              <Reveal key={course.title} delay={(i % 3) * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-ae-xl border border-white/[0.07] bg-ae-surface/60 p-5 transition-all hover:-translate-y-1.5 hover:border-white/15">
                  {/* Cabecera visual */}
                  <div
                    className={cn(
                      "relative mb-4 grid aspect-[16/9] place-items-center overflow-hidden rounded-ae-lg border",
                      a.border,
                      a.bg,
                    )}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
                    <course.icon className={cn("h-10 w-10", a.text)} strokeWidth={1.5} />
                    <span
                      className={cn(
                        "absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-label text-[11px] font-bold uppercase tracking-wide",
                        badgeStyle[course.badge],
                      )}
                    >
                      {course.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug">{course.title}</h3>

                  <dl className="mt-4 space-y-2 text-sm text-ae-muted">
                    <div className="flex items-center gap-2">
                      <Signal className="h-4 w-4 text-ae-soft" />
                      <span>{course.level}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-ae-soft" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MonitorPlay className="h-4 w-4 text-ae-soft" />
                      <span>{course.modality}</span>
                    </div>
                  </dl>

                  <a
                    href="#contacto"
                    className={cn(
                      "mt-5 inline-flex items-center gap-1 text-sm font-semibold transition-transform group-hover:translate-x-0.5",
                      a.text,
                    )}
                  >
                    Ver programa <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
