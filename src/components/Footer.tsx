import Image from "next/image";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { FOOTER, NAV_LINKS } from "@/lib/content";
import { asset } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-ae-bg-deep">
      <div className="container-ae py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Marca */}
          <div>
            <Image
              src={asset("/brand/aecode-logo.svg")}
              alt="AECODE"
              width={150}
              height={35}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ae-muted">
              {FOOTER.brandLine}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {FOOTER.socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-ae-muted transition-colors hover:border-ae-border/40 hover:text-ae-text"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Columnas de links */}
          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="font-label text-xs font-bold uppercase tracking-[0.16em] text-ae-soft">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ae-muted transition-colors hover:text-ae-text"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Contacto */}
          <div>
            <h3 className="font-label text-xs font-bold uppercase tracking-[0.16em] text-ae-soft">
              Contacto
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={FOOTER.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-ae border border-ae-green/25 bg-ae-green/[0.06] px-3.5 py-2.5 text-sm font-medium text-ae-text transition-colors hover:bg-ae-green/[0.1]"
              >
                <MessageCircle className="h-4 w-4 text-ae-green" />
                WhatsApp
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 text-ae-muted" />
              </a>
              <a
                href={`mailto:${FOOTER.contact.email}`}
                className="flex items-center gap-2.5 rounded-ae border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-sm font-medium text-ae-text transition-colors hover:border-ae-border/40"
              >
                <Mail className="h-4 w-4 text-ae-lavender" />
                {FOOTER.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-xs text-ae-muted">
            © {new Date().getFullYear()} AECODE. Todos los derechos reservados.
          </p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Pie de página">
            {NAV_LINKS.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-ae-muted transition-colors hover:text-ae-text"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
