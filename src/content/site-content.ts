export type NavItem = {
  label: string;
  href: string;
};

export type CourseItem = {
  title: string;
  description: string;
  detail: string;
};

export type BenefitItem = {
  text: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const siteContent = {
  academyName: "Hanamaru Nihongo",
  academyNameJa: "花丸日本語",
  tagline: "Academia de idioma y cultura japonesa",
  description:
    "Landing institucional para una academia de japonés con una presencia visual serena, moderna y fácil de mantener.",
  backgroundImage: "/hero-bg.jpg",
  hero: {
    accentJa: "\u3088\u3046\u3053\u305d",
    eyebrow: "Idioma, cultura y acompañamiento cercano",
    title: "Hanamaru Nihongo",
    subtitle: "Academia de idioma y cultura japonesa",
    description:
      "Una propuesta cálida y profesional para estudiar japonés con claridad, constancia y una experiencia cultural que acompañe el aprendizaje.",
    primaryCta: {
      label: "Consultar",
      href: "#contacto",
    },
    secondaryCta: {
      label: "Ver cursos",
      href: "#cursos",
    },
    stats: [
      { label: "Modalidad", value: "Online o presencial" },
      { label: "Clases", value: "Grupales e individuales" },
      { label: "Acompañamiento", value: "Humano y progresivo" },
    ],
  },
  about: {
    title: "Sobre la academia",
    body: [
      "Hanamaru Nihongo acompaña procesos de aprendizaje reales, sostenibles y humanos. La propuesta combina una base gramatical clara, práctica oral y un vínculo constante con la cultura japonesa.",
      "Las clases están pensadas para que cada estudiante avance con objetivos concretos, materiales seleccionados y un ritmo ordenado que permita incorporar el idioma con confianza.",
    ],
    highlights: [
      "Clases para adolescentes y adultos",
      "Seguimiento cercano y materiales curados",
      "Aprendizaje claro y sostenible",
    ],
  },
  teacher: {
    title: "Sobre la profesora",
    name: "Aiko Tanaka",
    role: "Profesora y coordinadora",
    bio: [
      "Con experiencia en enseñanza de japonés como lengua extranjera, acompaña a estudiantes que comienzan desde cero y a quienes buscan profundizar su dominio del idioma.",
      "Su enfoque combina orden, escucha y práctica aplicada. Cada clase busca que el aprendizaje sea claro, amable y útil para objetivos concretos como viajar, rendir exámenes o conversar con mayor seguridad.",
    ],
    credentials: [
      "Enfoque comunicativo",
      "Planificación por nivel",
      "Acompañamiento constante",
    ],
    photoAlt: "Presentacion de la profesora",
  },
  courses: {
    title: "Cursos y niveles",
    description: "Niveles y formatos pensados para acompanar distintas etapas del aprendizaje.",
    items: [
      {
        title: "Inicial",
        description:
          "Para quienes empiezan desde cero y necesitan una base clara en escritura, lectura y estructuras básicas.",
        detail: "Hiragana, katakana, vocabulario cotidiano y primeras conversaciones.",
      },
      {
        title: "Intermedio",
        description:
          "Profundización gramatical, lectura de textos breves y desarrollo de mayor soltura en situaciones reales.",
        detail: "Más vocabulario, comprensión auditiva y práctica oral guiada.",
      },
      {
        title: "Avanzado",
        description:
          "Trabajo con estructuras complejas, matices del idioma y producción oral y escrita con feedback detallado.",
        detail: "Lectura, conversación y uso más natural del japonés.",
      },
      {
        title: "Conversación",
        description:
          "Encuentros orientados a ganar fluidez, mejorar la comprensión auditiva y usar el idioma con mayor confianza.",
        detail: "Práctica activa, corrección en contexto y foco comunicativo.",
      },
    ] as CourseItem[],
  },
  benefits: {
    title: "Por qué elegir Hanamaru Nihongo",
    items: [
      { text: "Clases dinámicas, claras y ordenadas." },
      { text: "Seguimiento personalizado según nivel y objetivos." },
      { text: "Integración de idioma y cultura japonesa." },
      { text: "Grupos reducidos y espacio real para participar." },
      { text: "Modalidad flexible según disponibilidad." },
    ] as BenefitItem[],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Necesito conocimientos previos para empezar?",
        answer:
          "No. Hay propuestas para quienes inician desde cero y también para estudiantes con experiencia previa.",
      },
      {
        question: "¿Las clases son individuales o grupales?",
        answer:
          "La academia puede ofrecer ambas modalidades según disponibilidad y momento del ciclo.",
      },
      {
        question: "¿Puedo estudiar si mi objetivo es conversar o viajar?",
        answer:
          "Sí. El recorrido puede orientarse a conversación, viaje, cultura general o metas académicas.",
      },
      {
        question: "¿Cómo se define el nivel adecuado?",
        answer:
          "A partir de una consulta inicial se revisan tus objetivos, tu experiencia y el ritmo de aprendizaje más conveniente.",
      },
      {
        question: "¿Se incluye material de estudio?",
        answer:
          "Sí. Se combinan materiales propios, recursos digitales y referencias seleccionadas para cada nivel.",
      },
    ] as FaqItem[],
  },
  contact: {
    title: "Consultas e inscripción",
    description:
      "Completá el formulario y Hanamaru Nihongo se pondrá en contacto para orientarte sobre niveles, modalidad y próximos grupos.",
    successMessage:
      "Consulta enviada. En breve vas a recibir una respuesta para continuar con la inscripción o resolver tus dudas.",
  },
  footer: {
    whatsapp: "https://wa.me/5491100000000",
    instagram: "https://instagram.com/hanamarunihongo",
    facebook: "https://facebook.com/hanamarunihongo",
    links: [
      { label: "Academia", href: "#academia" },
      { label: "Cursos", href: "#cursos" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" },
    ] as NavItem[],
  },
  nav: [
    { label: "Academia", href: "#academia" },
    { label: "Profesora", href: "#profesora" },
    { label: "Cursos", href: "#cursos" },
    { label: "FAQ", href: "#faq" },
    { label: "Contacto", href: "#contacto" },
  ] as NavItem[],
};

export const metadataContent = {
  title: `${siteContent.academyName} | Academia de japonés`,
  description:
    "Academia de japonés con enfoque humano, estética serena y una experiencia clara para estudiar idioma y cultura japonesa.",
  siteUrl: "https://hanamarunihongo.com",
  ogImage: "/opengraph-image",
};
