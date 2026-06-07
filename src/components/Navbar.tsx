"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/content";
import { asset, cn } from "@/lib/utils";
import { Button } from "./ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del body cuando el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-container items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6",
          scrolled
            ? "mt-2 rounded-ae-xl border border-white/[0.08] bg-ae-bg-deep/70 py-2.5 backdrop-blur-xl sm:mx-4 lg:mx-auto lg:max-w-content"
            : "mt-0 border border-transparent py-4",
        )}
      >
        <a href="#inicio" className="flex items-center gap-2" aria-label="AECODE inicio">
          <Image
            src={asset("/brand/aecode-logo.svg")}
            alt="AECODE"
            width={132}
            height={31}
            priority
            className="h-7 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ae-muted transition-colors hover:bg-white/[0.06] hover:text-ae-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="#training" variant="ghost" size="md">
            Explorar programas
          </Button>
          <Button href="#contacto" variant="primary" size="md">
            Unirme a AECODE
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-ae border border-white/10 bg-white/[0.04] text-ae-text lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={cn(
          "fixed inset-0 top-0 z-40 origin-top bg-ae-bg-deep/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-6 pb-8 pt-24">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-ae px-4 py-3 text-lg font-semibold text-ae-text transition-colors hover:bg-white/[0.06]"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4 flex flex-col gap-3">
            <Button href="#training" variant="secondary" onClick={() => setOpen(false)}>
              Explorar programas
            </Button>
            <Button href="#contacto" variant="primary" onClick={() => setOpen(false)}>
              Unirme a AECODE
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
