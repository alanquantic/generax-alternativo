export const siteConfig = {
  name: "GENERAX",
  legalName: "GENERAX Power",
  url: "https://www.generax.mx",
  description:
    "Venta de generadores eléctricos, transformadores industriales y soluciones de energía de respaldo para industria, comercio e infraestructura crítica en México.",
  locale: "es_MX",
  telephone: "+52 81 1550 3100",
  whatsappNumber: "528124118539",
  whatsappDisplay: "+52 81 2411 8539",
  whatsappText: "Hola, necesito una cotización para un proyecto de energía.",
  serviceArea: "México",
  heroImage: "/media/GENERAX-Generador-Electrico9.jpg",
  ogImage: "/media/GENERAX-Generador-Electrico9.jpg",
  // Versión del logo con fondo blanco convertido en transparencia real,
  // para que no se recorte una caja blanca sobre el papel ni sobre el footer.
  logo: "/media/generax-logo-alpha.png",
  logoOriginal: "/media/generax-logo.png",
  tagline: "Soluciones B2B para continuidad operativa",
};

export function buildWhatsAppUrl(message = siteConfig.whatsappText) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(productName: string) {
  return buildWhatsAppUrl(`Hola, necesito una cotización del ${productName}.`);
}

export function telHref() {
  return `tel:${siteConfig.telephone.replace(/\D/g, "")}`;
}

/**
 * Arquitectura de información alternativa.
 * El sitio original separa Tienda / Generadores / Transformadores / Soluciones.
 * Aquí se consolidan en Catálogo (equipos), Aplicaciones (industrias + modos de
 * operación) y se añade Blog como capa editorial.
 */
export const navigation = [
  { href: "/catalogo/", label: "Catálogo" },
  { href: "/transformadores/", label: "Transformadores" },
  { href: "/aplicaciones/", label: "Aplicaciones" },
  { href: "/servicios/", label: "Servicios" },
  { href: "/blog/", label: "Blog" },
  { href: "/nosotros/", label: "Nosotros" },
];

export const footerNavigation = [
  {
    title: "Equipos",
    links: [
      { href: "/catalogo/", label: "Catálogo de generadores" },
      { href: "/transformadores/", label: "Transformadores" },
      { href: "/catalogo/#comparador", label: "Comparador de capacidades" },
    ],
  },
  {
    title: "Proyecto",
    links: [
      { href: "/aplicaciones/", label: "Aplicaciones por industria" },
      { href: "/servicios/", label: "Servicios y postventa" },
      { href: "/contacto/", label: "Solicitar cotización" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { href: "/nosotros/", label: "Nosotros" },
      { href: "/blog/", label: "Blog técnico" },
      { href: "/contacto/", label: "Contacto comercial" },
    ],
  },
];

export const trustBar = [
  "Respuesta comercial en 24 horas",
  "Sectores industriales, salud, hotelería y logística",
  "Motor Cummins y configuraciones a medida",
  "Cobertura nacional y soporte postventa",
];

export const companyMetrics = [
  { value: "24 h", label: "para respuesta comercial inicial" },
  { value: "20 - 500 kW", label: "en catálogo base de generadores" },
  { value: "5 - 3000 kVA+", label: "en transformadores y proyectos especiales" },
  { value: "Cobertura nacional", label: "para industria, comercio y sitios críticos" },
];

export const valueProps = [
  {
    title: "Asesoría técnica antes de cotizar",
    body: "Te ayudamos a definir capacidad, combustible, transferencia y forma de operación antes de seleccionar el equipo.",
  },
  {
    title: "Soluciones para continuidad operativa",
    body: "Cotizamos pensando en el impacto sobre planta, hospital, hotel, almacén o infraestructura crítica.",
  },
  {
    title: "Configuraciones a la medida",
    body: "Integramos ATS, tableros automáticos, monitoreo remoto y distintas configuraciones según el proyecto.",
  },
  {
    title: "Soporte postventa y seguimiento",
    body: "Acompañamos con puesta en marcha, mantenimiento, refacciones y atención comercial posterior a la venta.",
  },
];

export const industrySolutions = [
  {
    slug: "manufactura",
    title: "Manufactura y plantas",
    body: "Respaldo para líneas de producción, compresores, sistemas críticos y operación continua.",
  },
  {
    slug: "hospitales",
    title: "Hospitales e infraestructura crítica",
    body: "Configuraciones para cargas sensibles, ATS, monitoreo y continuidad en contingencia.",
  },
  {
    slug: "hoteles",
    title: "Hoteles y desarrollos inmobiliarios",
    body: "Energía de respaldo para huéspedes, bombas, clima, elevadores y operación comercial.",
  },
  {
    slug: "logistica",
    title: "Logística y almacenes",
    body: "Respaldo para centros de distribución, sistemas de seguridad, racks móviles y frío industrial.",
  },
  {
    slug: "construccion",
    title: "Construcción y proyectos temporales",
    body: "Soluciones móviles o fijas para obra, campamentos, soldadura y operación remota.",
  },
  {
    slug: "data-centers",
    title: "Data centers y TI",
    body: "Proyectos con redundancia, monitoreo y control para infraestructura digital sensible.",
  },
];

export const solutionModes = [
  {
    title: "Respaldo de emergencia",
    body: "Para operaciones que deben entrar en segundos al perder red: salud, hotelería, retail y sitios críticos.",
  },
  {
    title: "Operación continua",
    body: "Para cargas permanentes o sitios remotos donde la energía no puede depender de la red pública.",
  },
  {
    title: "Proyectos temporales",
    body: "Obra, mantenimiento mayor, campamentos y eventos industriales con demanda acotada pero urgente.",
  },
  {
    title: "Expansión y modernización",
    body: "Cuando el cliente necesita crecer capacidad, mejorar transferencia o actualizar infraestructura existente.",
  },
];

export const serviceOffers = [
  {
    title: "Dimensionamiento y selección",
    body: "Levantamiento comercial-técnico para definir potencia, combustible, transferencia y operación.",
  },
  {
    title: "Puesta en marcha y capacitación",
    body: "Arranque controlado, checklist y entrenamiento operativo para el equipo del cliente.",
  },
  {
    title: "Mantenimiento preventivo",
    body: "Planes por horas de uso, criticidad y condiciones del sitio para reducir paros no programados.",
  },
  {
    title: "Refacciones y postventa",
    body: "Seguimiento de componentes clave, consumibles, garantías y asistencia comercial.",
  },
];

export const processSteps = [
  "Diagnóstico comercial y técnico del proyecto.",
  "Definición de capacidad, combustible, transferencia y alcance.",
  "Cotización y coordinación comercial.",
  "Coordinación de puesta en marcha y postventa.",
];

export const transformerTypes = [
  {
    title: "Distribución",
    body: "Para plantas industriales, plazas comerciales, naves logísticas y alimentación principal.",
  },
  {
    title: "Pedestal y poste",
    body: "Soluciones exteriores de media a baja tensión con gabinete robusto y protección.",
  },
  {
    title: "Tipo seco",
    body: "Aplicaciones interiores, hospitales, centros de datos y espacios con mayores exigencias de seguridad.",
  },
  {
    title: "Especiales a medida",
    body: "Configuraciones personalizadas para maquinaria, automatización y proyectos con requerimientos específicos.",
  },
];

export const transformerTechnicalBlocks = [
  { title: "Capacidad", body: "Desde 5 kVA hasta más de 3000 kVA según proyecto." },
  { title: "Configuración", body: "Monofásica o trifásica, delta, estrella y combinaciones específicas." },
  { title: "Construcción", body: "Núcleo de acero al silicio, bobinas de cobre y acabados anticorrosivos." },
  { title: "Normativa", body: "Diseño y especificación alineados a exigencias de proyecto, industria y seguridad." },
];

export const companyDifferentiators = [
  {
    title: "Experiencia técnica y comercial",
    body: "GENERAX nació integrando especialistas en generación eléctrica, operación comercial y soluciones para continuidad energética.",
  },
  {
    title: "Enfoque en continuidad operativa",
    body: "Atendemos industrias, comercios y proyectos donde la energía no es opcional y una interrupción representa riesgo real.",
  },
  {
    title: "Atención cercana y postventa",
    body: "La propuesta de valor no termina con la venta: buscamos soporte, seguimiento y respuesta ágil durante todo el proyecto.",
  },
];

export const quoteChecklist = [
  "Ciudad o estado del proyecto.",
  "Capacidad estimada o tipo de carga.",
  "Combustible preferido si ya existe restricción.",
  "Fecha objetivo o urgencia operativa.",
  "Si es respaldo, continua o proyecto temporal.",
];

export const commercialPromises = [
  "Respuesta inicial en menos de 24 horas hábiles.",
  "Atención por llamada y WhatsApp comercial.",
  "Soporte para generadores, transformadores y servicios.",
  "Seguimiento para proyectos estándar y especiales.",
];

export const homeFaqs = [
  {
    question: "¿Qué tipo de proyectos atiende GENERAX?",
    answer:
      "Atendemos proyectos para industria, comercio, hoteles, hospitales, logística, construcción e infraestructura crítica que requieren energía de respaldo u operación continua.",
  },
  {
    question: "¿Manejan generadores diésel y gas?",
    answer:
      "Sí. Cotizamos generadores diésel y opciones a gas LP o natural según autonomía, operación, disponibilidad de combustible y criticidad del sitio.",
  },
  {
    question: "¿También cotizan transformadores y equipos especiales?",
    answer:
      "Sí. Además de generadores, atendemos transformadores de distribución, pedestal, poste, tipo seco y desarrollos a medida para cada proyecto.",
  },
  {
    question: "¿Puedo solicitar atención por WhatsApp?",
    answer:
      "Sí. Puedes abrir una conversación directa por WhatsApp desde cualquier página y compartir ahí mismo los datos principales de tu proyecto.",
  },
];

export const generatorFaqs = [
  {
    question: "¿Cómo elegir la capacidad correcta de un generador?",
    answer:
      "Se parte de la carga real, el tipo de arranque de los equipos, la simultaneidad, el crecimiento esperado y la criticidad operativa del sitio.",
  },
  {
    question: "¿Qué combustible conviene más para una operación industrial?",
    answer:
      "Depende de la autonomía requerida, la disponibilidad de combustible, el costo operativo, las normativas del sitio y las horas de uso esperadas.",
  },
  {
    question: "¿Cuándo necesito ATS y monitoreo remoto?",
    answer:
      "En operaciones que no pueden depender de intervención manual: hospitales, hoteles, manufactura continua, logística y sitios críticos.",
  },
];

export const transformerFaqs = [
  {
    question: "¿Qué ventaja aporta un transformador con devanados de cobre?",
    answer:
      "Mayor conductividad, menor calentamiento y mejor comportamiento a largo plazo frente a opciones con materiales menos robustos.",
  },
  {
    question: "¿Qué información debe traer una solicitud de cotización de transformador?",
    answer:
      "Capacidad, voltajes, configuración monofásica o trifásica, tipo de instalación, ambiente de operación y norma o condicionante del proyecto.",
  },
  {
    question: "¿El sitio puede captar proyectos especiales y no solo producto estándar?",
    answer:
      "Sí. Cotizamos tanto soluciones estándar como desarrollos especiales con capacidades, configuraciones y condiciones específicas de instalación.",
  },
];
