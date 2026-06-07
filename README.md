# AECODE 2.0 — Landing

Landing page premium para **AECODE**, la comunidad de IA aplicada al sector AEC
(Arquitectura, Ingeniería y Construcción). Reconstrucción propia inspirada en la
arquitectura narrativa de aecode.ai, pensada como base para evolucionar hacia una
plataforma EdTech / comunidad completa.

## Stack

- **Next.js 15** (App Router) · **TypeScript**
- **Tailwind CSS 3** (sistema de diseño AECODE en `tailwind.config.ts`)
- **Framer Motion** (animaciones decorativas/interactivas)
- **Lucide React** (iconografía)

## Cómo ejecutar

```bash
npm install        # ya ejecutado
npm run dev        # desarrollo en http://localhost:3000
npm run build      # build de producción (export estático)
npm start          # servir el build
```

> El proyecto está configurado con `images.unoptimized: true`, por lo que el build
> es compatible con hosting estático (GitHub Pages, Netlify, Vercel).

## Estructura

```
src/
├── app/
│   ├── layout.tsx        # fuentes (Manrope + Barlow), metadata/SEO, skip-link, guard `js`
│   ├── page.tsx          # composición de todas las secciones
│   └── globals.css       # tokens, utilidades, botones, scroll-reveal, reduced-motion
├── components/
│   ├── Navbar.tsx         # sticky + glassmorphism al hacer scroll + menú móvil
│   ├── Hero.tsx           # título, métricas, orbe IA, tags flotantes
│   ├── EcosystemSection.tsx
│   ├── ProblemSection.tsx     # antes/después
│   ├── TrainingSection.tsx    # cards de programas
│   ├── AIHubSection.tsx       # panel de agentes tipo dashboard
│   ├── SummitSection.tsx      # bloque épico oscuro
│   ├── CommunitySection.tsx   # red de nodos
│   ├── AIAssistantDemo.tsx    # copiloto IA (chat mock funcional)
│   ├── TalentSection.tsx      # Beca Talent
│   ├── TestimonialsSection.tsx
│   ├── PartnersSection.tsx    # logo wall en marquee
│   ├── FAQSection.tsx         # acordeón
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   └── ui/                # primitivas: Button, FeatureCard, MetricCard,
│                          #            GlowOrb, FloatingCard, Reveal, SectionHeading
└── lib/
    ├── content.ts        # TODO el copy y data centralizados (fácil de conectar a un CMS)
    └── utils.ts          # cn() + mapa de acentos de marca
```

## Sistema de diseño

Derivado del `DESIGN.md` oficial de AECODE (dark-first):

- **Fondos:** `#0E1121` / `#0D0F1F` · **Superficies:** `#13172F` / `#1B1E3C`
- **Marca:** índigo `#4A3AC1`, violeta `#6D70F9`, azul `#4465EE`
- **Capa tech/IA (AECODE 2.0):** cian `#18C8FF` / `#35E6F7`
- **Comunidad:** verde `#17B14E`
- **Tipografía:** Manrope (display/UI) + Barlow Semi Condensed (labels técnicos)

Todos los tokens viven en `tailwind.config.ts` con el prefijo `ae-` (p. ej. `bg-ae-surface`,
`text-ae-cyan`, `bg-ae-tech`).

## Decisiones de robustez / accesibilidad

- **El contenido es visible sin JS.** Las animaciones de scroll (`Reveal`) usan
  IntersectionObserver + CSS guardado por la clase `.js` (añadida antes del paint),
  de modo que sin JavaScript todo el contenido se muestra. El hero usa animación CSS
  pura (es el LCP, no debe depender de JS).
- **`prefers-reduced-motion`** respetado globalmente: sin desplazamientos ni stagger.
- Focus ring visible, skip-link, estructura semántica (`section`, `nav`, `figure`),
  contraste alto, labels en botones.

## Qué mejorar en la próxima versión (AECODE 2.0)

- Conectar el copiloto IA a un backend real (recomendación por perfil, RAG).
- Personalización por perfil y rutas de aprendizaje dinámicas.
- Dashboard de usuario, sistema de cursos y CRM educativo.
- Integraciones: WhatsApp, Notion/Drive, n8n.
- Logos reales de partners e imágenes de cursos (hoy hay placeholders tipográficos).
- CMS para `lib/content.ts` y métricas de aprendizaje.
- i18n y modo claro (los tokens light ya están documentados en `DESIGN.md`).
```
