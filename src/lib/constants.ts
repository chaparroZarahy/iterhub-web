import type {
  AiLineItem,
  AssistanceScenario,
  BusinessModelItem,
  CircuitNodeInfo,
  CircuitStepItem,
  ExperienceCaseItem,
  MarketplaceStage,
  NavItem,
  SectionId,
} from "@/types";

export const SECTION_IDS = {
  inicio: "inicio",
  nosotros: "nosotros",
  modelos: "modelos",
  ia: "inteligencia-artificial",
  asistencias: "asistencias",
  marketplace: "marketplace",
  circuito: "circuito",
  experiencia: "experiencia",
} as const satisfies Record<string, SectionId>;

export const COPYRIGHT_YEAR = 2026;

export const CIRCUIT_DEMO_EVENT = "ubuntec:start-circuit-demo";

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Inicio", href: `#${SECTION_IDS.inicio}`, sectionId: SECTION_IDS.inicio },
  { label: "Modelos", href: `#${SECTION_IDS.modelos}`, sectionId: SECTION_IDS.modelos },
  {
    label: "Inteligencia artificial",
    href: `#${SECTION_IDS.ia}`,
    sectionId: SECTION_IDS.ia,
  },
  {
    label: "Asistencias",
    href: `#${SECTION_IDS.asistencias}`,
    sectionId: SECTION_IDS.asistencias,
  },
  {
    label: "Marketplace",
    href: `#${SECTION_IDS.marketplace}`,
    sectionId: SECTION_IDS.marketplace,
  },
  {
    label: "Circuito económico",
    href: `#${SECTION_IDS.circuito}`,
    sectionId: SECTION_IDS.circuito,
  },
  {
    label: "Experiencia",
    href: `#${SECTION_IDS.experiencia}`,
    sectionId: SECTION_IDS.experiencia,
  },
];

export const HERO_CONTENT = {
  eyebrow: "Portafolio Ubuntec",
  titlePrefix: "IA, comercio y financiación",
  titleAccent: "conectados.",
  description:
    "Desarrollamos soluciones de inteligencia artificial, tiendas digitales y asistencias para que empresas, entidades y comercios puedan atender mejor y vender a sus comunidades.",
  primaryCta: {
    label: "Explorar portafolio",
    href: `#${SECTION_IDS.modelos}`,
  },
  secondaryCta: {
    label: "Ver una compra en acción",
    href: `#${SECTION_IDS.circuito}`,
  },
  models: ["B2C", "B2B2C", "B2B"] as const,
  orbitItems: [
    { id: "ia", label: "Inteligencia artificial", position: "top" as const },
    { id: "marketplace", label: "Marketplace", position: "right" as const },
    { id: "financiacion", label: "Financiación", position: "bottom" as const },
    { id: "asistencias", label: "Asistencias", position: "left" as const },
  ],
} as const;

export const ABOUT_US_CONTENT = {
  eyebrow: "Nosotros",
  titleLineOne: "Convertimos la innovación",
  titleLineTwoPrefix: "en",
  titleAccent: "resultados.",
  description:
    "Integramos inteligencia artificial, analítica de datos y ecosistemas digitales para crear soluciones inteligentes, conectar oportunidades, transformar negocios y acelerar el futuro de las organizaciones.",
} as const;

export const BUSINESS_MODELS_CONTENT = {
  eyebrow: "Modelos de negocio",
  title: "Tres formas de llegar al cliente",
  description:
    "Explora qué ofrecemos directamente a las personas, qué construimos para los aliados y qué hacemos llegar a sus comunidades.",
  exampleLabel: "Ejemplo de aplicación",
  items: [
    {
      id: "b2c",
      code: "B2C",
      target: "Personas",
      blurb: "Cursos, compras y orientación directa.",
      exampleTitle: "Aprendizaje y compra directa",
      exampleSummary:
        "Una persona toma un curso práctico de IA o compra en una tienda digital con orientación durante el proceso.",
    },
    {
      id: "b2b2c",
      code: "B2B2C",
      target: "Aliados y sus comunidades",
      blurb: "Tiendas, asistencias y financiación en una misma experiencia.",
      exampleTitle: "Marketplace de un aliado",
      exampleSummary:
        "Una cooperativa ofrece a sus asociados una tienda con su marca, conecta comercios y habilita la financiación de compras según el acuerdo.",
    },
    {
      id: "b2b",
      code: "B2B",
      target: "Organizaciones",
      blurb: "Formación, automatización e integraciones a la medida.",
      exampleTitle: "Automatización para una organización",
      exampleSummary:
        "Una empresa, cooperativa o fondo de empleados forma a su equipo y contrata un agente o una integración para resolver un proceso específico.",
    },
  ] as readonly BusinessModelItem[],
};

export const AI_CONTENT = {
  eyebrow: "Inteligencia artificial",
  title: "De aprender IA a ponerla en operación",
  description:
    "Acompañamos a personas, líderes y equipos para que pasen de un primer taller a soluciones a la medida de sus procesos y usuarios.",
  roadmap: [
    "Formar",
    "Priorizar",
    "Prototipar",
    "Probar",
    "Poner en operación",
  ] as const,
  lines: [
    {
      id: "cursos",
      title: "Cursos",
      shortDescription: "Aprendizaje práctico por niveles",
      categoryLabel: "Formación abierta",
      detailTitle: "Cursos aplicados de IA",
      detailDescription:
        "Rutas de aprendizaje con ejercicios que las personas pueden llevar a su trabajo desde la primera sesión.",
      bullets: [
        "Fundamentos y uso responsable de IA",
        "Instrucciones para tareas de trabajo",
        "Ejercicios para roles y procesos concretos",
      ],
    },
    {
      id: "capacitaciones",
      title: "Capacitaciones",
      shortDescription: "Talleres para líderes y equipos",
      categoryLabel: "Adopción organizacional",
      detailTitle: "Capacitaciones para cada equipo",
      detailDescription:
        "Talleres que conectan el aprendizaje con las decisiones de los líderes y el trabajo diario de los equipos.",
      bullets: [
        "Sesiones para alta gerencia y consejeros",
        "Talleres por área y nivel de experiencia",
        "Priorización de oportunidades con el equipo",
      ],
    },
    {
      id: "formalizacion",
      title: "Formalización",
      shortDescription: "Casos de uso, responsables y medición",
      categoryLabel: "Paso a operación",
      detailTitle: "Formalización de iniciativas",
      detailDescription:
        "Convertimos la idea en un caso de uso listo para validar, con alcance y criterio de éxito acordados con el aliado.",
      bullets: [
        "Proceso y responsables definidos",
        "Fuentes autorizadas, reglas y escalamiento",
        "Indicadores para evaluar el piloto",
      ],
    },
    {
      id: "desarrollos",
      title: "Desarrollos",
      shortDescription: "Automatización e integración de procesos",
      categoryLabel: "Construcción e integración",
      detailTitle: "Desarrollos y automatizaciones",
      detailDescription:
        "Diseñamos flujos para tareas repetitivas y conectamos los sistemas que necesita el proceso.",
      bullets: [
        "Diagnóstico, prototipo y pruebas",
        "Integraciones con sistemas y fuentes del aliado",
        "Pilotos para servicio, soporte o back office",
      ],
    },
    {
      id: "agentes",
      title: "Agentes personalizados",
      shortDescription: "Diseñados con el conocimiento del aliado",
      categoryLabel: "Asistencia especializada",
      detailTitle: "Agentes con conocimiento del aliado",
      detailDescription:
        "Diseñamos el agente sobre las fuentes, las políticas y los casos que el aliado autoriza para cada canal.",
      bullets: [
        "Configuración de tono, funciones y permisos",
        "Conexión a catálogo, pedidos o base de conocimiento",
        "Pruebas de respuestas y escalamiento",
      ],
    },
    {
      id: "productos",
      title: "Productos a la medida",
      shortDescription: "Soluciones adaptadas al negocio",
      categoryLabel: "Soluciones por aliado",
      detailTitle: "Productos de IA a la medida",
      detailDescription:
        "Combinamos los componentes según el problema y el flujo real de trabajo de la organización.",
      bullets: [
        "Diagnóstico y diseño de la experiencia",
        "Integración de agentes, datos y automatizaciones",
        "Acompañamiento y ajustes tras el piloto",
      ],
    },
  ] as readonly AiLineItem[],
};

export const ASSISTANCES_CONTENT = {
  eyebrow: "Asistencias con IA",
  title: "Un agente diseñado para cada servicio",
  description:
    "Construimos agentes con el conocimiento, el tono y las reglas del aliado. Pueden orientar a personas, consultar información autorizada e identificar cuándo escalar a un equipo humano.",
  demoBadge: "Demostración",
  replayLabel: "Repetir",
  scenarios: [
    {
      id: "compra",
      iconKey: "shopping",
      title: "Asistencia en la compra",
      subtitle: "Catálogo y orientación para financiar",
      chatTitle: "Agente de compras",
      chatFoot: "Catálogo del aliado y opción de financiación",
      messages: [
        {
          side: "person",
          content: "¿Tienen audífonos que pueda comprar con financiación?",
        },
        {
          side: "agent",
          content:
            "Puedo mostrarte los audífonos de la tienda y la opción para solicitar financiación con tu entidad.",
        },
        { side: "person", content: "Quiero ver esa opción." },
        {
          side: "agent",
          content:
            "Abre el producto y selecciona «Financiar con mi entidad» al finalizar la compra. Allí podrás conocer las condiciones.",
        },
      ],
    },
    {
      id: "posventa",
      iconKey: "service",
      title: "Servicio y posventa",
      subtitle: "Pedidos, solicitudes y escalamiento",
      chatTitle: "Agente de servicio",
      chatFoot: "Consulta autorizada y escalamiento a servicio",
      messages: [
        {
          side: "person",
          content: "Necesito cambiar la dirección de mi pedido.",
        },
        {
          side: "agent",
          content:
            "Primero validemos el pedido. Si aún se puede modificar, te indicaré cómo actualizarlo.",
        },
        { side: "person", content: "Ya aparece como despachado." },
        {
          side: "agent",
          content:
            "Te derivo al equipo de servicio con el contexto de la solicitud para que revise las opciones de entrega.",
        },
      ],
    },
    {
      id: "soporte",
      iconKey: "support",
      title: "Soporte interno",
      subtitle: "Manual de procesos y conocimiento de equipos",
      chatTitle: "Agente de soporte interno",
      chatFoot: "Base de conocimiento y procedimientos del aliado",
      messages: [
        {
          side: "person",
          content: "¿Qué documentos necesito para vincular un comercio?",
        },
        {
          side: "agent",
          content:
            "Puedo mostrarte la lista del manual vigente y dónde registrar la solicitud.",
        },
        { side: "person", content: "¿Y si el comercio ofrece servicios?" },
        {
          side: "agent",
          content:
            "Te muestro el procedimiento aplicable a servicios y el canal para resolver excepciones.",
        },
      ],
    },
  ] as readonly AssistanceScenario[],
};

export const MARKETPLACE_CONTENT = {
  eyebrow: "Tiendas digitales y marketplace",
  title: "Un canal de venta para el aliado y sus comercios",
  description:
    "Usamos VTEX como base tecnológica para conectar comercios. El aliado puede publicar sus propios productos y sumar vendedores que aporten inventario, servicios y convenios a la tienda.",
  modalitiesTitle: "Modalidades trabajadas.",
  modalitiesNote:
    "Tienda con marca propia, con o sin reciprocidad según el convenio, y participación en Marketplace Juntos.",
  storeHeaderTitle: "Tienda del aliado",
  storeHeaderBadge: "Catálogo de demostración",
  bannerEyebrow: "Operación sobre VTEX",
  stages: [
    {
      id: "vincular",
      stepNumber: "01",
      label: "Vincular comercios",
      bannerTitle: "Comercios que amplían la oferta",
      bannerDescription:
        "Vinculamos comercios y definimos su operación dentro de la tienda del aliado.",
    },
    {
      id: "publicar",
      stepNumber: "02",
      label: "Publicar catálogo",
      bannerTitle: "Cada comercio publica su oferta",
      bannerDescription:
        "El aliado y sus comercios cargan productos o servicios, precios, imágenes, disponibilidad y condiciones.",
    },
    {
      id: "vender",
      stepNumber: "03",
      label: "Vender y financiar",
      bannerTitle: "Una compra en la tienda del aliado",
      bannerDescription:
        "El cliente elige, arma el carrito y selecciona la financiación de la entidad cuando está habilitada.",
    },
    {
      id: "entregar",
      stepNumber: "04",
      label: "Entregar y atender",
      bannerTitle: "Del pedido a la posventa",
      bannerDescription:
        "El vendedor prepara y entrega. La tienda centraliza la consulta del estado y orienta al cliente si necesita asistencia.",
    },
  ] as readonly MarketplaceStage[],
  categories: [
    { id: "tecnologia", label: "Tecnología" },
    { id: "experiencias", label: "Experiencias" },
    { id: "formacion", label: "Formación" },
  ] as const,
};

export const CIRCUIT_CONTENT = {
  eyebrow: "Circuito económico",
  title: "Una compra financiada dentro del ecosistema",
  description:
    "La entidad ofrece la tienda y financia la compra. La venta se liquida al comercio vinculado y el cliente paga sus cuotas a la misma entidad.",
  coreTitle: "Ubuntec",
  coreSubtitle: "Conecta la operación",
  legendMoney: "Flujo de dinero",
  legendOperation: "Navegación, orden o entrega",
  disclaimer:
    "Ejemplo simulado. La aprobación y la liquidación se rigen por las condiciones del aliado y su convenio.",
  nodes: [
    {
      id: "client",
      label: "Cliente",
      role: "Compra y paga cuotas",
      x: 0.5,
      y: 0.14,
    },
    {
      id: "store",
      label: "Tienda del aliado",
      role: "Marketplace",
      x: 0.83,
      y: 0.5,
    },
    {
      id: "merchant",
      label: "Comercio",
      role: "Vende y entrega",
      x: 0.5,
      y: 0.86,
    },
    {
      id: "entity",
      label: "Entidad aliada",
      role: "Ofrece la tienda y financia",
      x: 0.17,
      y: 0.5,
    },
  ] as readonly CircuitNodeInfo[],
  steps: [
    {
      id: "entrada",
      shortLabel: "Entrada",
      title: "El cliente entra a la tienda",
      description:
        "Abre la tienda de su entidad, explora el catálogo y encuentra un producto de un comercio vinculado.",
      area: "Tienda del aliado",
      badge: "Catálogo abierto",
      detail: "Tecnología · Audífonos inalámbricos",
      value: "$240.000 COP",
      iconKind: "catalog",
      links: [["client", "store", "operation"]],
    },
    {
      id: "compra",
      shortLabel: "Compra",
      title: "El cliente confirma su elección",
      description:
        "Agrega el producto al carrito. El marketplace identifica al comercio y muestra la opción de financiar con la entidad aliada.",
      area: "Resumen del carrito",
      badge: "1 producto",
      detail: "Audífonos inalámbricos",
      value: "$240.000 COP",
      iconKind: "cart",
      links: [
        ["client", "store", "operation"],
        ["store", "merchant", "operation"],
      ],
    },
    {
      id: "financiacion",
      shortLabel: "Financiación",
      title: "La entidad aprueba la financiación",
      description:
        "El cliente solicita el crédito a la misma entidad que le ofrece la tienda. En este ejemplo, la entidad lo aprueba y la orden queda confirmada.",
      area: "Financiar con mi entidad",
      badge: "Aprobado",
      detail: "Monto de la compra financiada",
      value: "$240.000 COP",
      iconKind: "finance",
      links: [
        ["client", "entity", "operation"],
        ["entity", "store", "operation"],
      ],
    },
    {
      id: "liquidacion",
      shortLabel: "Liquidación",
      title: "El comercio entrega y recibe su pago",
      description:
        "El vendedor entrega el producto. El importe de la venta se liquida al comercio de la red según lo pactado, con los recursos de la compra financiada.",
      area: "Orden de compra",
      badge: "Entregada",
      detail: "Comercio vinculado · Liquidación según convenio",
      iconKind: "delivery",
      links: [
        ["entity", "merchant", "money"],
        ["merchant", "client", "operation"],
      ],
    },
    {
      id: "recaudo",
      shortLabel: "Recaudo",
      title: "Las cuotas regresan a la entidad",
      description:
        "El cliente paga las cuotas a la misma entidad. Así, la originación, la venta a un comercio vinculado y el recaudo ocurren dentro del circuito de aliados.",
      area: "Pago de cuotas",
      badge: "Circuito cerrado",
      detail: "Cliente → Entidad aliada · Recaudo",
      iconKind: "payment",
      links: [
        ["client", "entity", "money"],
        ["entity", "merchant", "money"],
        ["merchant", "client", "operation"],
      ],
    },
  ] as readonly CircuitStepItem[],
};

export const EXPERIENCE_CONTENT = {
  eyebrow: "Experiencia Ubuntec",
  title: "Del taller a la tienda digital",
  description:
    "Algunos de los proyectos que hemos trabajado en formación, soporte y comercio para el sector solidario.",
  cases: [
    {
      id: "cooperativas-inteligentes",
      category: "Formación en IA",
      title: "Cooperativas Inteligentes",
      description:
        "Taller con Ascoop y formación en IA para líderes y consejeros de Juriscoop.",
    },
    {
      id: "agente-consultas",
      category: "Asistencia interna",
      title: "Agente para consultas operativas",
      description:
        "Desarrollo de un asistente de soporte para consultar procesos, productos y procedimientos internos.",
    },
    {
      id: "tiendas-aliados",
      category: "Comercio digital",
      title: "Tiendas para aliados",
      description:
        "Trabajo en tiendas como Yo También Quiero y diseño de una tienda de marca propia para Cooptraiss.",
    },
  ] as readonly ExperienceCaseItem[],
  closingText:
    "El aliado puede empezar con formación, un agente o una tienda y conectar los demás servicios a medida que los necesite.",
  closingCtaLabel: "Reproducir una compra",
};
