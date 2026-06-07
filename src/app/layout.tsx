import type { Metadata, Viewport } from "next";
import { Manrope, Barlow_Semi_Condensed } from "next/font/google";
import { asset } from "@/lib/utils";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const barlow = Barlow_Semi_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
  weight: ["500", "600", "700"],
});

const siteUrl = "https://apalpan.github.io/aecode-2-clone";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AECODE — IA aplicada a la Ingeniería y la Construcción",
    template: "%s · AECODE",
  },
  description:
    "La comunidad donde la ingeniería aprende, aplica y escala con inteligencia artificial. Training certificado, AI Hub, Summit y red profesional para el sector AEC.",
  keywords: [
    "AECODE",
    "IA aplicada",
    "AEC",
    "arquitectura",
    "ingeniería",
    "construcción",
    "BIM",
    "VDC",
    "automatización",
    "cursos certificados",
    "comunidad",
  ],
  authors: [{ name: "AECODE" }],
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "AECODE",
    title: "AECODE — IA aplicada a la Ingeniería y la Construcción",
    description:
      "La comunidad donde la ingeniería aprende, aplica y escala con inteligencia artificial.",
    images: [
      { url: asset("/brand/aecodito.png"), width: 440, height: 440, alt: "AECODITO" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AECODE — IA aplicada a la Ingeniería y la Construcción",
    description:
      "La comunidad donde la ingeniería aprende, aplica y escala con inteligencia artificial.",
    images: [asset("/brand/aecodito.png")],
  },
  icons: {
    icon: asset("/brand/aecode-isotipo.png"),
  },
};

export const viewport: Viewport = {
  themeColor: "#0E1121",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${barlow.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {/* Marca JS disponible antes del paint: habilita las animaciones de scroll
            sin que el contenido quede oculto cuando no hay JS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ae-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
