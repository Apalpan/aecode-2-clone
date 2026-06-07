/**
 * Contenido centralizado de la landing AECODE 2.0.
 * Todo el copy y data viven aquí para mantener los componentes limpios
 * y facilitar la futura conexión a un CMS / backend.
 */

import type { LucideIcon } from "lucide-react";
import {
  GraduationCap,
  Cpu,
  CalendarDays,
  Users,
  Sparkles,
  Building2,
  Boxes,
  Workflow,
  LineChart,
  Compass,
  HardHat,
  BrainCircuit,
  Bot,
  MessageSquare,
  Layers,
  Wallet,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Training", href: "#training" },
  { label: "AI Hub", href: "#ai-hub" },
  { label: "Summit", href: "#summit" },
  { label: "Comunidad", href: "#comunidad" },
  { label: "Beca Talent", href: "#talento" },
  { label: "Contacto", href: "#contacto" },
] as const;

export const HERO = {
  eyebrow: "IA aplicada al sector AEC",
  title: ["La comunidad donde la ingeniería", "aprende, aplica y escala con IA."],
  subtitle:
    "Training certificado, un AI Hub con casos reales, Summit y una red de +85K profesionales de Arquitectura, Ingeniería y Construcción. No enseñamos herramientas sueltas: construimos criterio profesional.",
  primaryCta: "Explorar programas",
  secondaryCta: "Unirme a la comunidad",
  floatingTags: ["BIM", "IA", "VDC", "Automatización", "Datos", "Construcción"],
};

export type Metric = { value: string; label: string; sub: string };

export const HERO_METRICS: Metric[] = [
  { value: "+85K", label: "Comunidad", sub: "profesionales AEC" },
  { value: "40+", label: "Programas", sub: "certificados y aplicados" },
  { value: "12", label: "Países", sub: "en Latinoamérica" },
  { value: "AI Hub", label: "IA aplicada", sub: "casos reales de obra" },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  cta: string;
  href: string;
  accent: "violet" | "cyan" | "green" | "blue";
};

export const ECOSYSTEM: Feature[] = [
  {
    icon: GraduationCap,
    title: "Training",
    description:
      "Programas certificados de IA, BIM, automatización y gestión que se aplican en proyectos reales.",
    cta: "Ver programas",
    href: "#training",
    accent: "violet",
  },
  {
    icon: Cpu,
    title: "AI Hub",
    description:
      "Laboratorio de IA aplicada: agentes, automatizaciones y dashboards para obra, costos y BIM.",
    cta: "Entrar al Hub",
    href: "#ai-hub",
    accent: "cyan",
  },
  {
    icon: CalendarDays,
    title: "Summit",
    description:
      "El evento donde la construcción conoce la IA. Conferencias, demos y networking de alto nivel.",
    cta: "Explorar Summit",
    href: "#summit",
    accent: "blue",
  },
  {
    icon: Users,
    title: "Comunidad",
    description:
      "Estudiantes, profesionales, instructores y empresas conectados para aprender y crecer juntos.",
    cta: "Unirme",
    href: "#comunidad",
    accent: "green",
  },
  {
    icon: Sparkles,
    title: "Beca Talent",
    description:
      "Detectamos y formamos talento AEC con becas y rutas hacia oportunidades reales de empleabilidad.",
    cta: "Postular",
    href: "#talento",
    accent: "violet",
  },
  {
    icon: Building2,
    title: "Empresas & Partners",
    description:
      "Formación a medida, implementación de IA y acceso a talento capacitado para tu organización.",
    cta: "Hablar con AECODE",
    href: "#contacto",
    accent: "blue",
  },
];

export const PROBLEM = {
  eyebrow: "El contexto",
  title: "El sector AEC cambia más rápido que sus métodos tradicionales.",
  intro:
    "La IA ya entró al diseño, la obra, los costos, la planificación y la gestión. El reto no es la herramienta: es el criterio para usarla bien.",
  pillars: [
    {
      icon: BrainCircuit,
      title: "Criterio, no solo herramientas",
      text: "Los profesionales necesitan saber cuándo, cómo y por qué aplicar IA — no solo qué botón apretar.",
    },
    {
      icon: Building2,
      title: "Empresas que necesitan talento",
      text: "Las organizaciones buscan gente capaz de implementar tecnología en proyectos reales.",
    },
    {
      icon: Workflow,
      title: "Formación + comunidad + aplicación",
      text: "AECODE conecta lo que hoy está disperso: aprender, conectar y aplicar en un solo ecosistema.",
    },
  ],
  before: {
    title: "Sin AECODE",
    items: [
      "Aprendizaje aislado",
      "Herramientas sueltas",
      "Baja conexión con la industria",
      "Poca aplicación real",
    ],
  },
  after: {
    title: "Con AECODE",
    items: [
      "Ruta de aprendizaje clara",
      "Comunidad activa",
      "Cursos aplicados a proyectos",
      "IA funcional + networking",
      "Certificación reconocida",
      "Oportunidades reales",
    ],
  },
};

export type Course = {
  icon: LucideIcon;
  title: string;
  level: "Inicial" | "Intermedio" | "Avanzado";
  duration: string;
  modality: string;
  badge: "Aplicado" | "Certificado" | "Nuevo";
  accent: "violet" | "cyan" | "green" | "blue";
};

export const TRAINING: Course[] = [
  {
    icon: BrainCircuit,
    title: "IA para Ingeniería y Construcción",
    level: "Intermedio",
    duration: "6 semanas",
    modality: "En vivo + on-demand",
    badge: "Nuevo",
    accent: "cyan",
  },
  {
    icon: Boxes,
    title: "BIM y Coordinación Digital",
    level: "Intermedio",
    duration: "8 semanas",
    modality: "En vivo",
    badge: "Certificado",
    accent: "violet",
  },
  {
    icon: Workflow,
    title: "Automatización y Programación",
    level: "Avanzado",
    duration: "5 semanas",
    modality: "On-demand",
    badge: "Aplicado",
    accent: "blue",
  },
  {
    icon: Compass,
    title: "Gestión de Proyectos Modernos",
    level: "Inicial",
    duration: "4 semanas",
    modality: "En vivo",
    badge: "Certificado",
    accent: "green",
  },
  {
    icon: LineChart,
    title: "VDC / Lean / Productividad",
    level: "Intermedio",
    duration: "6 semanas",
    modality: "En vivo + on-demand",
    badge: "Aplicado",
    accent: "violet",
  },
  {
    icon: HardHat,
    title: "Herramientas Digitales para Obra",
    level: "Inicial",
    duration: "3 semanas",
    modality: "On-demand",
    badge: "Nuevo",
    accent: "cyan",
  },
];

export type Agent = {
  icon: LucideIcon;
  name: string;
  role: string;
  status: "Activo" | "Beta" | "Pronto";
};

export const AI_HUB = {
  eyebrow: "AI Hub",
  title: "Laboratorio de IA aplicada al sector AEC.",
  subtitle:
    "Casos de uso, agentes y automatizaciones que pasan de la teoría a la aplicación real: obra, planificación, presupuestos, BIM y gestión.",
  capabilities: [
    "Agentes de IA especializados",
    "Automatización de procesos",
    "Dashboards de datos",
    "Prompts especializados AEC",
    "Flujos con datos de proyecto",
    "Asistentes para obra y BIM",
  ],
  agents: [
    { icon: Workflow, name: "Agente de Procesos", role: "Mapea y optimiza flujos de obra", status: "Activo" },
    { icon: GraduationCap, name: "Agente de Cursos", role: "Arma tu ruta de aprendizaje", status: "Activo" },
    { icon: Users, name: "Agente de Comunidad", role: "Conecta perfiles y mentores", status: "Beta" },
    { icon: Layers, name: "Agente de Proyectos", role: "Coordina BIM y entregables", status: "Beta" },
    { icon: Wallet, name: "Agente de Presupuestos", role: "Estima costos y partidas", status: "Pronto" },
    { icon: Bot, name: "Agente de Soporte", role: "Resuelve dudas técnicas 24/7", status: "Activo" },
  ] as Agent[],
};

export const SUMMIT = {
  eyebrow: "AECODE Summit",
  title: "El evento donde la construcción conoce la IA.",
  subtitle:
    "Conferencias, demos tecnológicas, networking y certificación. La cita anual del ecosistema AEC, presencial y virtual.",
  highlights: [
    "Conferencias magistrales",
    "Demos tecnológicas en vivo",
    "Networking con empresas líderes",
    "Sponsors y aliados del sector",
    "Certificación de asistencia",
    "Experiencia presencial + virtual",
  ],
  stats: [
    { value: "2K+", label: "Asistentes" },
    { value: "40+", label: "Speakers" },
    { value: "30+", label: "Empresas aliadas" },
  ],
  primaryCta: "Explorar Summit",
  secondaryCta: "Ver próximas fechas",
};

export const COMMUNITY = {
  eyebrow: "Comunidad",
  title: "El corazón de AECODE es la comunidad.",
  subtitle:
    "Una red viva de personas y organizaciones que aprenden, comparten y construyen el futuro del sector AEC.",
  center: "AECODE",
  nodes: [
    "Universidades",
    "Empresas",
    "Talento",
    "Cursos",
    "Eventos",
    "AI Hub",
    "Oportunidades",
    "Mentores",
  ],
  roles: [
    "Estudiantes",
    "Profesionales",
    "Embajadores",
    "Instructores",
    "Empresas",
    "Partners",
    "Mentores",
  ],
};

export type ChatOption = {
  q: string;
  a: string;
  chips?: string[];
};

export const ASSISTANT = {
  eyebrow: "AECODE 2.0",
  title: "Tu copiloto de aprendizaje AECODE.",
  subtitle:
    "Pregúntale qué curso tomar, arma tu ruta por perfil, resuelve dudas técnicas y conéctate con la comunidad. Una demo de lo que viene.",
  assistantName: "AECODITO",
  greeting:
    "¡Hola! Soy AECODITO, tu copiloto AECODE. ¿En qué te ayudo hoy? Elige una opción 👇",
  options: [
    {
      q: "¿Qué curso debería tomar?",
      a: "Cuéntame tu perfil y objetivo. Si vienes de obra y quieres dar el salto a IA, te recomiendo empezar por «IA para Ingeniería y Construcción» + «Automatización». ¿Quieres que arme la ruta completa?",
      chips: ["Soy de obra", "Soy proyectista", "Soy estudiante"],
    },
    {
      q: "Arma mi ruta de aprendizaje",
      a: "Ruta sugerida (3 meses): 1) Fundamentos de IA aplicada → 2) BIM y Coordinación Digital → 3) Automatización y Programación. Cada módulo incluye un proyecto aplicado y certificación.",
      chips: ["Acelerar a 6 semanas", "Enfocar en BIM", "Enfocar en datos"],
    },
    {
      q: "¿Tienen certificado?",
      a: "Sí. Todos los programas otorgan certificación verificable, y los proyectos aplicados quedan en tu portafolio AECODE para mostrar a empleadores.",
      chips: ["Ver programas", "Hablar con asesor"],
    },
    {
      q: "Conéctame con la comunidad",
      a: "Te puedo conectar con mentores de tu especialidad, el canal de tu país y los próximos eventos del Summit. ¿Por dónde empezamos?",
      chips: ["Buscar mentor", "Eventos cercanos", "Unirme al WhatsApp"],
    },
  ] as ChatOption[],
};

export const TALENT = {
  eyebrow: "Beca Talent",
  title: "Talento que no se queda mirando: se forma y se conecta.",
  subtitle:
    "Detectamos talento AEC con potencial, lo formamos con becas y lo conectamos con oportunidades reales en empresas del ecosistema.",
  steps: [
    {
      step: "01",
      title: "Postulas",
      text: "Cuéntanos tu perfil y motivación. Sin barreras económicas para empezar.",
    },
    {
      step: "02",
      title: "Te formas",
      text: "Accedes a programas certificados con proyectos aplicados y mentoría.",
    },
    {
      step: "03",
      title: "Te conectas",
      text: "Entras al radar de empresas que buscan talento capaz de implementar tecnología.",
    },
  ],
  perks: [
    "Becas parciales y totales",
    "Mentoría 1:1",
    "Portafolio con proyectos reales",
    "Acceso a bolsa de empleo AEC",
  ],
  primaryCta: "Postular a la beca",
  secondaryCta: "Conocer requisitos",
};

export type Testimonial = {
  name: string;
  role: string;
  tag: "Alumno" | "Embajador" | "Instructor" | "Partner";
  quote: string;
  initials: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "María Fernanda Ríos",
    role: "Ingeniera Civil · Perú",
    tag: "Alumno",
    quote:
      "Pasé de usar IA por curiosidad a aplicarla en planificación de obra. Los proyectos del curso eran exactamente mis casos reales.",
    initials: "MR",
  },
  {
    name: "Diego Salazar",
    role: "BIM Manager · Colombia",
    tag: "Embajador",
    quote:
      "La comunidad es lo que marca la diferencia. Aquí encuentras criterio, no solo tutoriales sueltos de YouTube.",
    initials: "DS",
  },
  {
    name: "Carla Méndez",
    role: "Arquitecta · México",
    tag: "Alumno",
    quote:
      "El AI Hub me dio plantillas y agentes que uso cada semana. Reduje horas de trabajo repetitivo en coordinación.",
    initials: "CM",
  },
  {
    name: "Javier Antúnez",
    role: "Docente VDC · Chile",
    tag: "Instructor",
    quote:
      "Enseñar en AECODE es distinto: los alumnos llegan con proyectos reales y se van aplicando lo aprendido al día siguiente.",
    initials: "JA",
  },
  {
    name: "Constructora Andina",
    role: "Empresa aliada",
    tag: "Partner",
    quote:
      "Capacitamos a 30 ingenieros con AECODE. La implementación de IA en presupuestos se notó en el primer trimestre.",
    initials: "CA",
  },
  {
    name: "Lucía Torres",
    role: "Estudiante de Ingeniería · Ecuador",
    tag: "Alumno",
    quote:
      "Entré con la Beca Talent. Hoy tengo certificación, portafolio y una práctica en una empresa del ecosistema.",
    initials: "LT",
  },
];

export const PARTNERS = {
  eyebrow: "Partners",
  title: "Empresas, comunidades e instituciones que conectan con el ecosistema AECODE.",
  // Placeholders tipográficos (sin assets externos protegidos).
  logos: [
    "Constructora Andina",
    "BIM Latam",
    "VDC Institute",
    "TechBuild",
    "Universidad AEC",
    "ProInnóvate",
    "Obra Digital",
    "Lean Perú",
    "CAD Studio",
    "DataObra",
  ],
};

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "¿Qué es AECODE?",
    a: "AECODE es la comunidad y plataforma de IA aplicada al sector AEC (Arquitectura, Ingeniería y Construcción). Reúne training certificado, un AI Hub, el Summit y una red profesional para aprender, conectar y aplicar tecnología con criterio.",
  },
  {
    q: "¿Qué puedo aprender en AECODE?",
    a: "IA aplicada, BIM y coordinación digital, automatización y programación, gestión de proyectos modernos, VDC/Lean y herramientas digitales para obra. Todo orientado a proyectos reales.",
  },
  {
    q: "¿Los cursos tienen certificado?",
    a: "Sí. Todos los programas otorgan certificación verificable, y los proyectos aplicados se suman a tu portafolio AECODE.",
  },
  {
    q: "¿AECODE es solo para estudiantes?",
    a: "No. La comunidad incluye estudiantes, profesionales en ejercicio, instructores, empresas y partners. Hay rutas para cada perfil.",
  },
  {
    q: "¿Cómo puedo ser embajador?",
    a: "Los embajadores son miembros activos que ayudan a crecer la comunidad. Puedes postular desde tu perfil una vez que formas parte de AECODE.",
  },
  {
    q: "¿Cómo puede una empresa colaborar?",
    a: "Ofrecemos formación a medida, implementación de IA y acceso a talento capacitado. Escríbenos desde la sección de contacto para diseñar un plan.",
  },
  {
    q: "¿Qué es el AI Hub?",
    a: "Es nuestro laboratorio de IA aplicada: agentes, automatizaciones, dashboards y prompts especializados para obra, planificación, presupuestos, BIM y gestión.",
  },
  {
    q: "¿Cómo me entero de próximos eventos?",
    a: "Uniéndote a la comunidad recibes el calendario del Summit y los eventos por país. También puedes seguirnos en redes y WhatsApp.",
  },
];

export const FINAL_CTA = {
  title: "La ingeniería moderna no se aprende mirando desde fuera.",
  subtitle:
    "Únete a la comunidad que está llevando la IA del discurso a los proyectos reales del sector AEC.",
  primaryCta: "Unirme a AECODE",
  secondaryCta: "Explorar programas",
};

export const FOOTER = {
  brandLine: "Ingeniería & Construcción Moderna, te la contamos nosotros.",
  columns: [
    {
      title: "Plataforma",
      links: [
        { label: "Training", href: "#training" },
        { label: "AI Hub", href: "#ai-hub" },
        { label: "Summit", href: "#summit" },
        { label: "Comunidad", href: "#comunidad" },
        { label: "Beca Talent", href: "#talento" },
      ],
    },
    {
      title: "AECODE",
      links: [
        { label: "Sobre nosotros", href: "#inicio" },
        { label: "Partners", href: "#partners" },
        { label: "Testimonios", href: "#testimonios" },
        { label: "FAQ", href: "#faq" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
  ],
  contact: {
    whatsapp: "https://wa.me/51999999999",
    email: "hola@aecode.ai",
  },
  socials: ["LinkedIn", "Instagram", "YouTube", "TikTok"],
};

export const CONTACT = {
  whatsapp: "https://wa.me/51999999999",
  email: "hola@aecode.ai",
};
