import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "success" | "ghost";
type Size = "lg" | "md";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  success: "btn-success",
  ghost: "btn-ghost",
};

const sizes: Record<Size, string> = {
  lg: "btn-lg",
  md: "btn-md",
};

/** Botón-enlace consistente con el sistema de diseño (clases en globals.css). */
export function Button({
  variant = "primary",
  size = "lg",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <a className={cn("btn", sizes[size], variants[variant], className)} {...props}>
      {children}
    </a>
  );
}
