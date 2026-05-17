export const navigation = [
  { href: "#servicios", label: "Servicios" },
  { href: "#equipo", label: "Equipo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export const hero = {
  title: "Plataformas que vuelven legible la complejidad.",
  typedPrefix: "",
  typedWords: [
    "Diseñar",
    "Desarrollar",
    "Transformar",
    "Automatizar",
  ],
  description:
    "Rade acompaña a organizaciones que necesitan convertir procesos dispersos en software claro, útil y preparado para crecer. Trabajamos sobre SaaS, empleabilidad, automatización, CRM, datos e interfaces de producto.",
  primaryCta: {
    href: "mailto:hola@rade.studio",
    label: "Iniciar conversación",
  },
  secondaryCta: {
    href: "#proyectos",
    label: "Explorar proyectos",
  },
  note: "Un equipo compacto para plataformas que requieren criterio de producto, precisión visual e integración técnica.",
  bullets: [
    "Plataformas SaaS y herramientas operativas",
    "Sistemas de empleabilidad y reclutamiento",
    "Automatización, CRM y reporting",
    "UX/UI, frontend y arquitectura de producto",
  ],
};

export const services = {
  title: "Capacidades pensadas para productos que hacen trabajo real.",
  description:
    "Nuestra forma de presentar servicios evita catálogo corporativo. Preferimos hablar de sistemas, flujos y decisiones que tienen impacto directo en operación, crecimiento y experiencia.",
  items: [
    {
      index: "01",
      title: "Plataformas SaaS",
      description:
        "Estructura de producto, interfaz, arquitectura frontend y consistencia visual para herramientas que necesitan crecer con orden.",
      note: "Producto digital, escalabilidad, diseño de sistema.",
    },
    {
      index: "02",
      title: "Empleabilidad y reclutamiento",
      description:
        "Portales, recorridos de matching, paneles de seguimiento y experiencias que conectan personas, oportunidades y resultados.",
      note: "Vacantes, perfiles, trazabilidad, acompañamiento.",
    },
    {
      index: "03",
      title: "Automatización y CRM",
      description:
        "Flujos operativos más claros, menos fricción manual y mejor lectura de cada etapa comercial o interna.",
      note: "Reglas de negocio, estados, coordinación.",
    },
    {
      index: "04",
      title: "Dashboards y reporting",
      description:
        "Visualización sobria y útil para seguimiento, control y toma de decisiones basada en datos.",
      note: "Indicadores, seguimiento, lectura ejecutiva.",
    },
    {
      index: "05",
      title: "Integraciones de producto",
      description:
        "Conexión entre frontend, backend, APIs y servicios para que experiencia, información y operación formen un solo sistema.",
      note: "Integración, consistencia, mantenibilidad.",
    },
    {
      index: "06",
      title: "UX/UI y diseño de producto",
      description:
        "Diseño editorial de interfaces, jerarquía visual y recorridos con menos ruido y más intención.",
      note: "Claridad, sistema visual, experiencia.",
    },
  ],
};

export const team = {
  title: "Cuatro perfiles. Una práctica compartida entre estrategia, diseño y tecnología.",
  description:
    "Presentamos al equipo como estudio, no como plantilla corporativa. Cada perfil aporta criterio, oficio y proximidad en toma de decisiones.",
  members: [
    {
      name: "Lucía Herrera",
      role: "Estrategia digital y dirección de producto",
      bio: "Ordena alcance, visión y prioridades para plataformas que necesitan equilibrio entre servicio, negocio y ejecución.",
      skills: "Discovery, roadmap, arquitectura funcional.",
    },
    {
      name: "Diego Martín",
      role: "Frontend y sistemas de interfaz",
      bio: "Construye experiencias con criterio visual, consistencia técnica y enfoque en rendimiento y mantenimiento.",
      skills: "React, TypeScript, design systems, performance.",
    },
    {
      name: "Valeria Soto",
      role: "UX/UI y diseño de producto",
      bio: "Traduce procesos complejos en recorridos comprensibles, tranquilos y sostenibles para usuarios, equipos y administradores.",
      skills: "Investigación, service flows, interfaz, prototipado.",
    },
    {
      name: "Andrés Vega",
      role: "Backend, datos e integración",
      bio: "Conecta reglas de negocio, fuentes de información y automatizaciones para que cada plataforma pueda operar con trazabilidad real.",
      skills: "APIs, reporting, procesos, arquitectura backend.",
    },
  ],
};

export const projects = {
  title: "Casos pensados como piezas curadas, no como tarjetas de catálogo.",
  description:
    "Cada bloque resume tipo de sistema, decisión de producto y resultado esperado. Estructura lista para reemplazar por proyectos reales sin cambiar lenguaje visual.",
  items: [
    {
      label: "Caso 01",
      title: "Seguimiento laboral y conexión de oportunidades",
      description:
        "Plataforma para acompañar perfiles, visualizar estados, registrar avances y conectar personas con vacantes desde un solo sistema.",
      tags: ["React", "Node.js", "PostgreSQL", "Panel administrativo"],
      impact:
        "Resultado: más visibilidad operativa, mejor trazabilidad y lectura más clara del proceso de inserción.",
      plateLabel: "Empleabilidad",
      plateTitle: "Plataforma operativa",
      plateText: "Perfiles, vacantes, seguimiento, reportes.",
    },
    {
      label: "Caso 02",
      title: "CRM diseñado para lectura comercial y coordinación interna",
      description:
        "Entorno personalizado para unificar pipeline, historial, tareas, alertas y puntos de control entre equipos.",
      tags: ["Next.js", "APIs", "Automatizaciones", "Reporting"],
      impact: "Resultado: menos fricción manual y decisiones mejor informadas en cada etapa.",
      plateLabel: "CRM",
      plateTitle: "Ritmo comercial",
      plateText: "Pipeline, postventa, alertas, tareas.",
    },
    {
      label: "Caso 03",
      title: "Plataforma de reclutamiento con matching y seguimiento",
      description:
        "Sistema para publicar oportunidades, gestionar candidatos y conectar criterios de búsqueda con decisiones de selección.",
      tags: ["TypeScript", "Filtros", "Formularios", "Analítica"],
      impact:
        "Resultado: proceso más ordenado, lectura más rápida y mejor respuesta para equipos y postulantes.",
      plateLabel: "Reclutamiento",
      plateTitle: "Matching y flujo",
      plateText: "Candidatos, vacantes, filtros, decisiones.",
    },
    {
      label: "Caso 04",
      title: "Automatización empresarial para aprobaciones y control operativo",
      description:
        "Solución interna para coordinar tareas, estados, aprobaciones y notificaciones sobre procesos críticos.",
      tags: ["Frontend modular", "Reglas de negocio", "Integraciones", "Métricas"],
      impact:
        "Resultado: menos cuellos de botella y mejor control sobre tiempo, estado y ejecución.",
      plateLabel: "Automatización",
      plateTitle: "Proceso orquestado",
      plateText: "Estados, aprobaciones, alertas, trazabilidad.",
    },
  ],
};

export const contact = {
  title: "Si proyecto necesita criterio, calma y capacidad de ejecución, conversemos.",
  description:
    "Estamos abiertos a propuestas de consultoría, rediseño de producto, construcción de plataformas y sistemas orientados a operación.",
  email: "hola@rade.studio",
  note: "Consultas iniciales, propuestas y conversaciones de alcance.",
  links: [
    { href: "https://www.linkedin.com", label: "LinkedIn", external: true },
    { href: "https://github.com", label: "GitHub", external: true },
    { href: "mailto:consultas@rade.studio", label: "Consultas", external: false },
  ],
};
