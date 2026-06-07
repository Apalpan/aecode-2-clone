import { Check, Activity } from "lucide-react";
import { AI_HUB } from "@/lib/content";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

const statusStyle: Record<string, string> = {
  Activo: "bg-ae-green/15 text-ae-green",
  Beta: "bg-ae-cyan/15 text-ae-cyan",
  Pronto: "bg-white/[0.06] text-ae-muted",
};

export function AIHubSection() {
  return (
    <section
      id="ai-hub"
      className="relative overflow-hidden border-y border-white/[0.06] bg-ae-bg-deep py-20 sm:py-28"
    >
      {/* Fondo tech */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(24,200,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(24,200,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px] opacity-50" />
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-ae-cyan/15 blur-[120px]" />
      </div>

      <div className="container-ae">
        <SectionHeading
          eyebrow={AI_HUB.eyebrow}
          title={
            <>
              Laboratorio de IA aplicada al{" "}
              <span className="text-gradient">sector AEC</span>
            </>
          }
          subtitle={AI_HUB.subtitle}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Capacidades */}
          <Reveal direction="right">
            <div className="h-full rounded-ae-xl border border-white/[0.08] bg-ae-surface/50 p-7">
              <h3 className="text-lg font-bold">Lo que puedes hacer</h3>
              <ul className="mt-5 space-y-3">
                {AI_HUB.capabilities.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-ae-muted">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ae-cyan/15">
                      <Check className="h-3 w-3 text-ae-cyan" />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Panel de agentes tipo dashboard */}
          <Reveal direction="left">
            <div className="rounded-ae-xl border border-white/[0.08] bg-ae-surface/60 p-5 shadow-card">
              <div className="mb-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Activity className="h-4 w-4 text-ae-cyan" />
                  Agentes AECODE
                </div>
                <div className="flex items-center gap-1.5 font-label text-xs text-ae-muted">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-ae-green" />
                  sistema activo
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {AI_HUB.agents.map((agent) => (
                  <div
                    key={agent.name}
                    className="group flex items-start gap-3 rounded-ae-lg border border-white/[0.06] bg-ae-bg/40 p-4 transition-colors hover:border-ae-cyan/30"
                  >
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-ae border border-ae-cyan/25 bg-ae-cyan/10">
                      <agent.icon className="h-5 w-5 text-ae-cyan" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="truncate text-sm font-bold">{agent.name}</h4>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-wide",
                            statusStyle[agent.status],
                          )}
                        >
                          {agent.status}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-ae-muted">
                        {agent.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
