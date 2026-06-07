"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  delay?: number;
  as?: "div" | "section" | "li" | "span";
  once?: boolean;
};

/**
 * Entrada por scroll robusta: el contenido es VISIBLE por defecto (clase `.reveal`
 * sin estilos ocultos). Solo cuando hay JS (clase `.js` en <html>, ver layout) el
 * CSS lo "arma" en opacity:0 y este observer le añade `is-visible` al entrar en
 * viewport. Así no hay dependencia de JS para ver el contenido y respeta
 * prefers-reduced-motion (override en globals.css). Más ligero que animar en scroll
 * con una librería.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  as = "div",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref}
      data-dir={direction}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={cn("reveal", visible && "is-visible", className)}
    >
      {children}
    </Tag>
  );
}
