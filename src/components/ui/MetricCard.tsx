import type { Metric } from "@/lib/content";

export function MetricCard({ value, label, sub }: Metric) {
  return (
    <div className="glass rounded-ae-lg px-4 py-3.5 text-left transition-colors hover:border-ae-border/40">
      <div className="bg-ae-tech bg-clip-text text-2xl font-extrabold leading-none text-transparent sm:text-[28px]">
        {value}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-ae-text">{label}</div>
      <div className="text-xs text-ae-muted">{sub}</div>
    </div>
  );
}
