/** Une clases condicionalmente (mini alternativa a clsx, sin dependencias). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Prefijo del sitio (vacío en local, `/aecode-2-clone` en GitHub Pages).
 * next/image con `unoptimized` no aplica basePath a las imágenes, así que las
 * rutas de assets deben pasar por `asset()`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

/** Mapa de acentos de marca → utilidades Tailwind reutilizables. */
export const ACCENT = {
  violet: {
    text: "text-ae-violet",
    bg: "bg-ae-violet/15",
    border: "border-ae-violet/40",
    glow: "shadow-[0_0_40px_-8px_rgba(109,112,249,0.6)]",
    ring: "from-ae-violet/30",
  },
  cyan: {
    text: "text-ae-cyan",
    bg: "bg-ae-cyan/15",
    border: "border-ae-cyan/40",
    glow: "shadow-[0_0_40px_-8px_rgba(24,200,255,0.55)]",
    ring: "from-ae-cyan/30",
  },
  blue: {
    text: "text-ae-blue",
    bg: "bg-ae-blue/15",
    border: "border-ae-blue/40",
    glow: "shadow-[0_0_40px_-8px_rgba(68,101,238,0.6)]",
    ring: "from-ae-blue/30",
  },
  green: {
    text: "text-ae-green",
    bg: "bg-ae-green/15",
    border: "border-ae-green/40",
    glow: "shadow-[0_0_40px_-8px_rgba(23,177,78,0.55)]",
    ring: "from-ae-green/30",
  },
} as const;

export type AccentKey = keyof typeof ACCENT;
