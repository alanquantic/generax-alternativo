/**
 * Blog editorial de GENERAX.
 *
 * Los cinco artículos reorganizan la misma información publicada en el sitio
 * (catálogo, capacidades, combustibles, tipos de transformador, sectores,
 * servicios y FAQ) en formato de lectura larga. No se introducen datos nuevos.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "note"; title: string; text: string }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "catalog"; filter: "todos" | "diesel" | "gas" };

export type Post = {
  slug: string;
  title: string;
  headline: string;
  excerpt: string;
  category: string;
  date: string;
  dateLabel: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  keywords: string[];
  blocks: Block[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "como-elegir-la-capacidad-de-un-generador",
    title: "Cómo elegir la capacidad correcta de un generador eléctrico",
    headline: "Cómo elegir la capacidad correcta de un generador eléctrico",
    excerpt:
      "La capacidad no se elige por catálogo: se parte de la carga real, del tipo de arranque de los equipos y del impacto que una interrupción tiene sobre la operación.",
    category: "Selección de equipo",
    date: "2026-06-08",
    dateLabel: "8 de junio de 2026",
    readingMinutes: 6,
    image: "/media/Generador-Generax-12.jpeg",
    imageAlt: "Generador Generax industrial con caseta acústica",
    keywords: [
      "capacidad de generador",
      "dimensionamiento de generadores",
      "kW y kVA",
      "generadores industriales México",
    ],
    blocks: [
      {
        type: "p",
        text: "La pregunta más frecuente antes de cotizar es también la más determinante: qué capacidad necesita el proyecto. Elegir de más encarece la inversión y complica la instalación; elegir de menos deja la operación expuesta justo cuando el equipo debería responder.",
      },
      {
        type: "p",
        text: "En GENERAX partimos de un principio simple: la selección correcta depende de la carga, la autonomía esperada y el impacto que una falla eléctrica tiene sobre tu operación. Por eso la asesoría técnica ocurre antes de cotizar, no después.",
      },
      { type: "h2", id: "de-donde-parte-el-calculo", text: "De dónde parte el cálculo" },
      {
        type: "p",
        text: "Para definir la capacidad correcta de un generador se parte de la carga real, el tipo de arranque de los equipos, la simultaneidad, el crecimiento esperado y la criticidad operativa del sitio. Son cinco variables y ninguna es opcional.",
      },
      {
        type: "ul",
        items: [
          "Carga real: qué se va a respaldar, no qué está instalado en el tablero.",
          "Tipo de arranque: motores, compresores y bombas exigen picos muy por encima de su consumo nominal.",
          "Simultaneidad: cuántas de esas cargas pueden coincidir en el peor escenario.",
          "Crecimiento esperado: si la planta o el desarrollo va a ampliarse, el equipo debe absorberlo.",
          "Criticidad operativa: cuánto cuesta un minuto sin energía en ese sitio.",
        ],
      },
      {
        type: "note",
        title: "Capacidad normal y capacidad de emergencia",
        text: "Las fichas del catálogo publican dos valores distintos. La capacidad de emergencia (standby) es la nominal del equipo; la capacidad normal (prime) es la que sostiene de forma continua. Un 500 kW / 625 kVA, por ejemplo, opera en 450 kW / 563 kVA de forma normal.",
      },
      { type: "h2", id: "los-cuatro-ejes-de-decision", text: "Los cuatro ejes de decisión" },
      {
        type: "p",
        text: "Antes de mirar precios conviene ordenar la conversación en cuatro ejes. Son los mismos que usamos en el levantamiento comercial-técnico de cada proyecto.",
      },
      {
        type: "table",
        caption: "Ejes de decisión para seleccionar un generador",
        head: ["Eje", "Qué se define"],
        rows: [
          [
            "Combustible",
            "Gas LP / natural para aplicaciones limpias o diésel para autonomía y carga pesada.",
          ],
          [
            "Capacidad",
            "Desde respaldo comercial hasta infraestructura de alta demanda con crecimiento escalable.",
          ],
          [
            "Control",
            "Configuraciones con ATS, tablero automático y monitoreo remoto para operación crítica.",
          ],
          [
            "Aplicación",
            "Hoteles, salud, manufactura, construcción, retail y logística con necesidades distintas.",
          ],
        ],
      },
      { type: "h2", id: "la-gama-en-numeros", text: "La gama, en números" },
      {
        type: "p",
        text: "El catálogo base de GENERAX cubre de 20 kW a 500 kW, con equipos diésel y una opción a gas LP / natural. Todos los modelos incluyen caseta acústica, tablero automático y operación a 60 Hz con un año de garantía.",
      },
      { type: "catalog", filter: "todos" },
      {
        type: "p",
        text: "La gama se lee mejor por segmento que por modelo suelto. Hasta 50 kW hablamos de respaldo comercial y pequeño industrial; entre 51 y 170 kW, de operación industrial media; entre 171 y 300 kW, de operación crítica y proyectos especiales; y de 301 kW en adelante, de infraestructura de alta demanda.",
      },
      { type: "h2", id: "cuando-hace-falta-ats", text: "Cuándo hace falta ATS y monitoreo remoto" },
      {
        type: "p",
        text: "La capacidad resuelve el cuánto, pero no el cómo. El ATS y el monitoreo remoto se vuelven necesarios en operaciones que no pueden depender de intervención manual: hospitales, hoteles, manufactura continua, logística y sitios críticos.",
      },
      {
        type: "p",
        text: "En esos casos la transferencia automática deja de ser un accesorio y pasa a ser parte del alcance. Integramos ATS, tableros automáticos, monitoreo remoto y distintas configuraciones según el proyecto.",
      },
      { type: "h2", id: "que-compartir-para-cotizar", text: "Qué compartir para cotizar" },
      {
        type: "p",
        text: "Si aún no tienes el número exacto, no es un obstáculo. Con estos datos podemos orientar la selección del equipo y dar una atención más ágil.",
      },
      {
        type: "ol",
        items: [
          "Tipo de proyecto, industria y ciudad o estado.",
          "Capacidad estimada o descripción de la carga.",
          "Combustible preferido y fecha objetivo.",
          "Si se trata de respaldo, operación continua o proyecto temporal.",
        ],
      },
      {
        type: "quote",
        text: "Más allá de vender generadores, GENERAX entrega confianza, soporte y soluciones reales de energía.",
      },
    ],
    faqs: [
      {
        question: "¿Cómo elegir la capacidad correcta de un generador?",
        answer:
          "Se parte de la carga real, el tipo de arranque de los equipos, la simultaneidad, el crecimiento esperado y la criticidad operativa del sitio.",
      },
      {
        question: "¿Cuándo necesito ATS y monitoreo remoto?",
        answer:
          "En operaciones que no pueden depender de intervención manual: hospitales, hoteles, manufactura continua, logística y sitios críticos.",
      },
    ],
    related: ["diesel-o-gas-lp-natural-que-combustible-conviene", "del-dimensionamiento-a-la-postventa"],
  },

  {
    slug: "diesel-o-gas-lp-natural-que-combustible-conviene",
    title: "Diésel o gas LP / natural: qué combustible conviene a tu operación",
    headline: "Diésel o gas LP / natural: qué combustible conviene",
    excerpt:
      "No hay un combustible mejor en abstracto. La decisión depende de la autonomía requerida, la disponibilidad, el costo operativo, la normativa del sitio y las horas de uso esperadas.",
    category: "Selección de equipo",
    date: "2026-06-22",
    dateLabel: "22 de junio de 2026",
    readingMinutes: 5,
    image: "/media/Generadores-a-diesel-mexico-2-1536x1152-1.jpeg",
    imageAlt: "Generadores diésel Generax instalados en México",
    keywords: [
      "generador diésel",
      "generador a gas LP",
      "gas natural",
      "combustible para generadores",
    ],
    blocks: [
      {
        type: "p",
        text: "Cuando un cliente pregunta qué combustible conviene más para una operación industrial, la respuesta honesta es que depende. Depende de la autonomía requerida, la disponibilidad de combustible, el costo operativo, las normativas del sitio y las horas de uso esperadas.",
      },
      {
        type: "p",
        text: "Esas cinco variables suelen inclinar la balanza antes que cualquier consideración de marca o precio de lista.",
      },
      { type: "h2", id: "el-criterio-corto", text: "El criterio corto" },
      {
        type: "table",
        caption: "Cómo se lee cada combustible en el catálogo",
        head: ["Combustible", "Perfil de uso"],
        rows: [
          ["Diésel", "Autonomía y carga pesada. Eficiencia, durabilidad y capacidad de soportar cargas exigentes."],
          ["Gas LP / Natural", "Aplicaciones limpias, con suministro disponible en sitio y operación de menor escala."],
        ],
      },
      {
        type: "p",
        text: "Los generadores diésel son equipos diseñados para producir electricidad utilizando un motor que funciona con diésel como combustible. Son reconocidos por su eficiencia, durabilidad y capacidad de soportar cargas pesadas, lo que los convierte en una opción ideal para aplicaciones industriales, comerciales y de emergencia.",
      },
      { type: "h2", id: "que-hay-en-catalogo", text: "Qué hay en catálogo por combustible" },
      {
        type: "p",
        text: "El catálogo activo concentra la gama diésel entre 50 kW y 500 kW, con motor Cummins a partir de 110 kW, y reserva la opción a gas LP / natural para el equipo de entrada de 20 kW / 25 kVA, monofásico y a 120/240 V.",
      },
      { type: "h3", text: "Gama a gas LP y natural" },
      { type: "catalog", filter: "gas" },
      { type: "h3", text: "Gama diésel" },
      { type: "catalog", filter: "diesel" },
      { type: "h2", id: "lo-que-comparten", text: "Lo que comparten todos los equipos" },
      {
        type: "p",
        text: "Más allá del combustible, la configuración base del catálogo es común y conviene tenerla presente al comparar.",
      },
      {
        type: "ul",
        items: [
          "Caseta acústica en todos los modelos.",
          "Tipo automático con tablero automático incluido.",
          "Frecuencia de 60 Hz.",
          "Garantía de 1 año.",
          "Voltaje 220/127 V, salvo el equipo a gas que opera en 120/240 V.",
          "Equipo nuevo, año 2025.",
        ],
      },
      { type: "h2", id: "voltaje-y-fases", text: "Voltaje, fases y transferencia" },
      {
        type: "p",
        text: "El combustible no se decide aislado del resto de la configuración. La opción a gas del catálogo es monofásica a 120/240 V, mientras que la gama diésel se publica a 220/127 V. Esa diferencia condiciona tablero, acometida e integración con el sistema existente.",
      },
      {
        type: "p",
        text: "Sobre esa base se define el control: ATS, tablero automático y monitoreo remoto para operación crítica, o configuraciones más simples cuando el sitio admite intervención manual.",
      },
      {
        type: "note",
        title: "Antes de comparar precios",
        text: "Te ayudamos a definir capacidad, combustible, transferencia y forma de operación antes de seleccionar el equipo. Es más barato corregir una hipótesis que un pedido.",
      },
    ],
    faqs: [
      {
        question: "¿Qué combustible conviene más para una operación industrial?",
        answer:
          "Depende de la autonomía requerida, la disponibilidad de combustible, el costo operativo, las normativas del sitio y las horas de uso esperadas.",
      },
      {
        question: "¿Manejan generadores diésel y gas?",
        answer:
          "Sí. Cotizamos generadores diésel y opciones a gas LP o natural según autonomía, operación, disponibilidad de combustible y criticidad del sitio.",
      },
    ],
    related: ["como-elegir-la-capacidad-de-un-generador", "energia-de-respaldo-por-industria"],
  },

  {
    slug: "tipos-de-transformadores-industriales",
    title: "Tipos de transformadores industriales: distribución, pedestal, poste y tipo seco",
    headline: "Tipos de transformadores industriales",
    excerpt:
      "Cada solución responde a una necesidad distinta de instalación, seguridad, capacidad y ambiente de operación. Una guía por los cuatro tipos que cotizamos.",
    category: "Transformadores",
    date: "2026-07-06",
    dateLabel: "6 de julio de 2026",
    readingMinutes: 5,
    image: "/media/transformadores-generax-2.jpeg",
    imageAlt: "Transformador Generax para soluciones industriales",
    keywords: [
      "transformadores industriales",
      "transformador tipo seco",
      "transformador pedestal",
      "devanados de cobre",
    ],
    blocks: [
      {
        type: "p",
        text: "La transformación es la parte del proyecto que menos se discute y más condiciona el resultado. Un transformador mal especificado limita la capacidad instalada, complica el mantenimiento o introduce un riesgo de seguridad donde no debería haberlo.",
      },
      {
        type: "p",
        text: "Atendemos industria, comercio, hospitales, centros logísticos y desarrollos que requieren transformación confiable y materiales de alta calidad, con capacidades desde 5 kVA hasta más de 3000 kVA según proyecto.",
      },
      { type: "h2", id: "los-cuatro-tipos", text: "Los cuatro tipos que cotizamos" },
      {
        type: "table",
        caption: "Tipos de transformador y su aplicación",
        head: ["Tipo", "Aplicación"],
        rows: [
          [
            "Distribución",
            "Para plantas industriales, plazas comerciales, naves logísticas y alimentación principal.",
          ],
          [
            "Pedestal y poste",
            "Soluciones exteriores de media a baja tensión con gabinete robusto y protección.",
          ],
          [
            "Tipo seco",
            "Aplicaciones interiores, hospitales, centros de datos y espacios con mayores exigencias de seguridad.",
          ],
          [
            "Especiales a medida",
            "Configuraciones personalizadas para maquinaria, automatización y proyectos con requerimientos específicos.",
          ],
        ],
      },
      {
        type: "p",
        text: "La elección entre uno y otro rara vez es estética: responde a dónde va instalado el equipo, qué ambiente enfrenta y qué nivel de exigencia de seguridad tiene el espacio.",
      },
      { type: "h2", id: "caracteristicas-tecnicas", text: "Características técnicas clave" },
      {
        type: "p",
        text: "Información útil para áreas de compras, mantenimiento, ingeniería y operación.",
      },
      {
        type: "table",
        head: ["Parámetro", "Especificación"],
        rows: [
          ["Capacidad", "Desde 5 kVA hasta más de 3000 kVA según proyecto."],
          ["Configuración", "Monofásica o trifásica, delta, estrella y combinaciones específicas."],
          ["Construcción", "Núcleo de acero al silicio, bobinas de cobre y acabados anticorrosivos."],
          [
            "Normativa",
            "Diseño y especificación alineados a exigencias de proyecto, industria y seguridad.",
          ],
        ],
      },
      { type: "h2", id: "por-que-cobre", text: "Por qué insistimos en el cobre" },
      {
        type: "p",
        text: "Un transformador con devanados de cobre aporta mayor conductividad, menor calentamiento y mejor comportamiento a largo plazo frente a opciones con materiales menos robustos. En equipos que van a operar durante años sin sustitución, esa diferencia se paga sola.",
      },
      {
        type: "note",
        title: "Qué debe traer una solicitud de cotización",
        text: "Capacidad, voltajes, configuración monofásica o trifásica, tipo de instalación, ambiente de operación y norma o condicionante del proyecto.",
      },
      { type: "h2", id: "estandar-y-especial", text: "Estándar y especial en la misma conversación" },
      {
        type: "p",
        text: "Cotizamos tanto soluciones estándar como desarrollos especiales con capacidades, configuraciones y condiciones específicas de instalación. Si el proyecto involucra maquinaria particular o automatización, el punto de partida es la condición de sitio, no el número de catálogo.",
      },
      {
        type: "p",
        text: "Además de generadores, atendemos transformadores de distribución, pedestal, poste, tipo seco y desarrollos a medida para cada proyecto: la misma conversación comercial puede cubrir generación y transformación.",
      },
    ],
    faqs: [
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
    ],
    related: ["energia-de-respaldo-por-industria", "del-dimensionamiento-a-la-postventa"],
  },

  {
    slug: "energia-de-respaldo-por-industria",
    title: "Energía de respaldo por industria: seis operaciones que no pueden detenerse",
    headline: "Energía de respaldo por industria",
    excerpt:
      "Cada sector requiere una lectura distinta de criticidad, transferencia, autonomía y continuidad operativa. Así se traduce eso en configuración de equipo.",
    category: "Aplicaciones",
    date: "2026-07-15",
    dateLabel: "15 de julio de 2026",
    readingMinutes: 6,
    image: "/media/generadores-100-kw-1.jpeg",
    imageAlt: "Generador Generax de 100 kW en instalación industrial",
    keywords: [
      "energía de respaldo",
      "continuidad operativa",
      "generadores para hospitales",
      "generadores para data centers",
    ],
    blocks: [
      {
        type: "p",
        text: "Trabajamos con sectores que no pueden detener su operación por una falla eléctrica o una infraestructura insuficiente. Manufactura, salud, hotelería, logística, construcción y data centers comparten esa condición, pero la resuelven de formas distintas.",
      },
      {
        type: "p",
        text: "Cotizamos pensando en el impacto sobre planta, hospital, hotel, almacén o infraestructura crítica: la configuración se deriva del riesgo, no al revés.",
      },
      { type: "h2", id: "seis-sectores", text: "Seis sectores, seis lecturas" },
      {
        type: "table",
        caption: "Sectores atendidos y qué se respalda en cada uno",
        head: ["Sector", "Qué se respalda"],
        rows: [
          [
            "Manufactura y plantas",
            "Respaldo para líneas de producción, compresores, sistemas críticos y operación continua.",
          ],
          [
            "Hospitales e infraestructura crítica",
            "Configuraciones para cargas sensibles, ATS, monitoreo y continuidad en contingencia.",
          ],
          [
            "Hoteles y desarrollos inmobiliarios",
            "Energía de respaldo para huéspedes, bombas, clima, elevadores y operación comercial.",
          ],
          [
            "Logística y almacenes",
            "Respaldo para centros de distribución, sistemas de seguridad, racks móviles y frío industrial.",
          ],
          [
            "Construcción y proyectos temporales",
            "Soluciones móviles o fijas para obra, campamentos, soldadura y operación remota.",
          ],
          [
            "Data centers y TI",
            "Proyectos con redundancia, monitoreo y control para infraestructura digital sensible.",
          ],
        ],
      },
      { type: "h2", id: "cuatro-modos-de-operacion", text: "Cuatro modos de operación" },
      {
        type: "p",
        text: "Si aún no defines el equipo exacto, podemos partir del tipo de operación y del riesgo que implica una interrupción. Casi todos los proyectos caen en uno de estos cuatro modos.",
      },
      { type: "h3", text: "Respaldo de emergencia" },
      {
        type: "p",
        text: "Para operaciones que deben entrar en segundos al perder red: salud, hotelería, retail y sitios críticos. Aquí la transferencia automática es parte del alcance, no un extra.",
      },
      { type: "h3", text: "Operación continua" },
      {
        type: "p",
        text: "Para cargas permanentes o sitios remotos donde la energía no puede depender de la red pública. El criterio de selección se desplaza hacia la capacidad normal sostenida y el consumo de combustible.",
      },
      { type: "h3", text: "Proyectos temporales" },
      {
        type: "p",
        text: "Obra, mantenimiento mayor, campamentos y eventos industriales con demanda acotada pero urgente. Soluciones móviles o fijas según la duración y el acceso al sitio.",
      },
      { type: "h3", text: "Expansión y modernización" },
      {
        type: "p",
        text: "Cuando el cliente necesita crecer capacidad, mejorar transferencia o actualizar infraestructura existente. El punto de partida es lo que ya está instalado.",
      },
      { type: "h2", id: "criticidad-y-capacidad", text: "De la criticidad a la capacidad" },
      {
        type: "p",
        text: "Los segmentos del catálogo se corresponden con estos perfiles. Los equipos de hasta 50 kW cubren comercio, retail, respaldo para oficinas y pequeño industrial. Entre 51 y 170 kW se ubican manufactura media, hoteles, logística y servicios con operación sensible. De 171 kW en adelante entran hospitales, plantas industriales, infraestructura crítica y operación de alta demanda.",
      },
      {
        type: "quote",
        text: "Atendemos industrias, comercios y proyectos donde la energía no es opcional y una interrupción representa riesgo real.",
      },
      { type: "h2", id: "cobertura", text: "Cobertura y alcance" },
      {
        type: "ul",
        items: [
          "Respuesta comercial en 24 horas.",
          "Sectores industriales, salud, hotelería y logística.",
          "Motor Cummins y configuraciones a medida.",
          "Cobertura nacional y soporte postventa.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Qué tipo de proyectos atiende GENERAX?",
        answer:
          "Atendemos proyectos para industria, comercio, hoteles, hospitales, logística, construcción e infraestructura crítica que requieren energía de respaldo u operación continua.",
      },
      {
        question: "¿Cuándo necesito ATS y monitoreo remoto?",
        answer:
          "En operaciones que no pueden depender de intervención manual: hospitales, hoteles, manufactura continua, logística y sitios críticos.",
      },
    ],
    related: ["como-elegir-la-capacidad-de-un-generador", "tipos-de-transformadores-industriales"],
  },

  {
    slug: "del-dimensionamiento-a-la-postventa",
    title: "Del dimensionamiento a la postventa: cómo acompañamos un proyecto de energía",
    headline: "Del dimensionamiento a la postventa",
    excerpt:
      "La propuesta de valor no termina con la venta. Cuatro servicios y cuatro pasos que sostienen la continuidad operativa después de que el equipo llega al sitio.",
    category: "Servicios",
    date: "2026-07-24",
    dateLabel: "24 de julio de 2026",
    readingMinutes: 5,
    image: "/media/generador-generax-200-KW-4.jpeg",
    imageAlt: "Generadores Generax en almacén listos para puesta en marcha y servicio",
    keywords: [
      "puesta en marcha de generadores",
      "mantenimiento preventivo",
      "postventa",
      "servicios de energía",
    ],
    blocks: [
      {
        type: "p",
        text: "Acompañamos a nuestros clientes desde la selección del equipo hasta el arranque y el seguimiento postventa para sostener la continuidad operativa. Además de la venta del equipo, damos seguimiento técnico y comercial para reducir riesgos en la operación.",
      },
      { type: "h2", id: "cuatro-servicios", text: "Cuatro servicios que complementan cada proyecto" },
      {
        type: "table",
        caption: "Oferta de servicio",
        head: ["Servicio", "Alcance"],
        rows: [
          [
            "Dimensionamiento y selección",
            "Levantamiento comercial-técnico para definir potencia, combustible, transferencia y operación.",
          ],
          [
            "Puesta en marcha y capacitación",
            "Arranque controlado, checklist y entrenamiento operativo para el equipo del cliente.",
          ],
          [
            "Mantenimiento preventivo",
            "Planes por horas de uso, criticidad y condiciones del sitio para reducir paros no programados.",
          ],
          [
            "Refacciones y postventa",
            "Seguimiento de componentes clave, consumibles, garantías y asistencia comercial.",
          ],
        ],
      },
      { type: "h2", id: "el-proceso", text: "Cómo se ordena el proceso" },
      {
        type: "p",
        text: "Buscamos que la transición desde la cotización hasta el arranque sea clara y ordenada. Cuatro pasos, en este orden.",
      },
      {
        type: "ol",
        items: [
          "Diagnóstico comercial y técnico del proyecto.",
          "Definición de capacidad, combustible, transferencia y alcance.",
          "Cotización y coordinación comercial.",
          "Coordinación de puesta en marcha y postventa.",
        ],
      },
      { type: "h2", id: "mantenimiento", text: "El mantenimiento no se programa por calendario" },
      {
        type: "p",
        text: "Los planes de mantenimiento preventivo se construyen por horas de uso, criticidad y condiciones del sitio. Un generador de respaldo en un hospital y uno en operación continua en un sitio remoto no comparten ciclo, aunque tengan la misma capacidad.",
      },
      {
        type: "p",
        text: "El objetivo es directo: reducir paros no programados. Todo lo demás —refacciones, consumibles, garantías— se organiza alrededor de eso.",
      },
      { type: "h2", id: "por-que-importa", text: "Por qué esto forma parte de la propuesta" },
      {
        type: "p",
        text: "GENERAX nació con un propósito claro: garantizar el suministro de energía confiable para industrias, comercios y proyectos en México y Latinoamérica. La propuesta de valor no termina con la venta: buscamos soporte, seguimiento y respuesta ágil durante todo el proyecto.",
      },
      {
        type: "note",
        title: "Atención comercial",
        text: "Respuesta inicial en menos de 24 horas hábiles, atención por llamada y WhatsApp comercial, soporte para generadores, transformadores y servicios, y seguimiento para proyectos estándar y especiales.",
      },
      { type: "h2", id: "que-compartir", text: "Qué conviene compartir" },
      {
        type: "p",
        text: "Si todavía no tienes todos los datos, podemos ayudarte a definirlos.",
      },
      {
        type: "ul",
        items: [
          "Ciudad o estado del proyecto.",
          "Capacidad estimada o tipo de carga.",
          "Combustible preferido si ya existe restricción.",
          "Fecha objetivo o urgencia operativa.",
          "Si es respaldo, continua o proyecto temporal.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Puedo solicitar atención por WhatsApp?",
        answer:
          "Sí. Puedes abrir una conversación directa por WhatsApp desde cualquier página y compartir ahí mismo los datos principales de tu proyecto.",
      },
      {
        question: "¿También cotizan transformadores y equipos especiales?",
        answer:
          "Sí. Además de generadores, atendemos transformadores de distribución, pedestal, poste, tipo seco y desarrollos a medida para cada proyecto.",
      },
    ],
    related: ["como-elegir-la-capacidad-de-un-generador", "tipos-de-transformadores-industriales"],
  },
];

export const sortedPosts = [...posts].sort((left, right) => right.date.localeCompare(left.date));

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getRelated(post: Post) {
  return post.related
    .map((slug) => getPost(slug))
    .filter((item): item is Post => Boolean(item));
}

export const blogCategories = Array.from(new Set(posts.map((post) => post.category)));
