import rawProducts from "./products.json";

type RawProduct = {
  id: number;
  name: string;
  slug: string;
  permalink: string;
  price: string;
  regular_price: string;
  currency: string;
  short_description: string;
  description: string;
  categories: string[];
  images: string[];
};

export type Product = {
  id: number;
  name: string;
  shortName: string;
  slug: string;
  routeSlug: string;
  permalink: string;
  price: number;
  currency: string;
  formattedPrice: string;
  compactPrice: string;
  summary: string;
  narrative: string[];
  specs: string[];
  specMap: Record<string, string>;
  categories: string[];
  image: string;
  gallery: string[];
  capacityKw: number;
  kva: number | null;
  fuel: string;
  fuelKey: "diesel" | "gas";
  voltage: string;
  motor: string;
  phases: string;
  frequency: string;
  warranty: string;
  panel: string;
  primeRating: string;
  standbyRating: string;
  segment: string;
  segmentKey: "comercial" | "media" | "critica" | "alta";
  useCases: string[];
};

function stripTags(input: string) {
  return input
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#36;/g, "$")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "-")
    .replace(/&#8217;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function extractListItems(input: string) {
  return Array.from(input.matchAll(/<li>(.*?)<\/li>/gi))
    .map((match) => stripTags(match[1]))
    .filter(Boolean);
}

/** Convierte ["Capacidad: 20 KW", "Monofasico"] en un mapa consultable. */
function buildSpecMap(specs: string[]) {
  const map: Record<string, string> = {};

  specs.forEach((spec) => {
    const separator = spec.indexOf(":");
    if (separator === -1) return;
    const key = spec.slice(0, separator).trim().toLowerCase();
    const value = spec.slice(separator + 1).trim();
    if (key && value) map[key] = value;
  });

  return map;
}

function extractCapacity(name: string) {
  const kwMatch = name.match(/(\d+)\s*KW/i);
  return kwMatch ? Number(kwMatch[1]) : 0;
}

function extractKva(name: string) {
  const kvaMatch = name.match(/(\d+)\s*KVA/i);
  return kvaMatch ? Number(kvaMatch[1]) : null;
}

function inferFuel(specs: string[], name: string) {
  const haystack = `${name} ${specs.join(" ")}`.toLowerCase();
  if (haystack.includes("gas lp") || haystack.includes("natural")) return "Gas LP / Natural";
  if (haystack.includes("diesel")) return "Diésel";
  return "A definir";
}

function inferVoltage(specMap: Record<string, string>) {
  return specMap["voltaje"] || "220/127 V";
}

function inferMotor(specMap: Record<string, string>, name: string) {
  if (specMap["motor"]) return specMap["motor"];
  if (name.toLowerCase().includes("cummins")) return "Cummins";
  return "Generax / configurable";
}

function inferPhases(specs: string[]) {
  const haystack = specs.join(" ").toLowerCase();
  if (haystack.includes("monofasico") || haystack.includes("monofásico")) return "Monofásico";
  if (haystack.includes("trifasico") || haystack.includes("trifásico")) return "Trifásico";
  return "Según configuración";
}

function inferSegment(capacityKw: number) {
  if (capacityKw <= 50) return "Respaldo comercial y pequeño industrial";
  if (capacityKw <= 170) return "Operación industrial media";
  if (capacityKw <= 300) return "Operación crítica y proyectos especiales";
  return "Infraestructura de alta demanda";
}

function inferSegmentKey(capacityKw: number): Product["segmentKey"] {
  if (capacityKw <= 50) return "comercial";
  if (capacityKw <= 170) return "media";
  if (capacityKw <= 300) return "critica";
  return "alta";
}

function inferUseCases(capacityKw: number) {
  if (capacityKw <= 50) {
    return [
      "Comercio y retail",
      "Respaldo para oficinas",
      "Pequeño industrial",
      "Aplicaciones con arranque automático",
    ];
  }

  if (capacityKw <= 170) {
    return ["Manufactura media", "Hoteles", "Logística", "Servicios con operación sensible"];
  }

  return ["Hospitales", "Plantas industriales", "Infraestructura crítica", "Operación de alta demanda"];
}

function shortenName(name: string) {
  return name
    .replace("Generador Eléctrico ", "")
    .replace(" Marca Generax", "")
    .replace(" Con Caseta Nuevo", "")
    .replace(" Motor Cummins", "")
    .trim();
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildRouteSlug(capacityKw: number, kva: number | null, fuel: string, motor: string) {
  const parts = ["generador", `${capacityKw}kw`];
  if (kva) parts.push(`${kva}kva`);
  parts.push(slugify(fuel === "Gas LP / Natural" ? "gas-lp-natural" : fuel));

  if (motor.toLowerCase().includes("cummins")) {
    parts.push("cummins");
  }

  return parts.join("-");
}

function imagePath(url: string) {
  const fileName = url.split("/").pop();
  return fileName ? `/media/${fileName}` : "/media/placeholder.png";
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: currency || "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

function compactPrice(price: number) {
  return new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 }).format(price);
}

function descriptionSummary(description: string) {
  const clean = stripTags(description);
  const sentences = clean.split(". ").slice(0, 1).join(". ");
  return sentences.endsWith(".") ? sentences : `${sentences}.`;
}

/** Quita el nombre del producto que WordPress dejaba embebido como <h1> en la descripción. */
function longDescription(description: string, name: string) {
  const paragraphs = Array.from(description.matchAll(/<p[^>]*>(.*?)<\/p>/gis))
    .map((match) => stripTags(match[1]))
    .filter((text) => text.length > 0 && !text.startsWith(name));

  return paragraphs;
}

const products = (rawProducts as RawProduct[])
  .map((product) => {
    const specs = extractListItems(product.description);
    const specMap = buildSpecMap(specs);
    const capacityKw = extractCapacity(product.name);
    const kva = extractKva(product.name);
    const fuel = inferFuel(specs, product.name);
    const motor = inferMotor(specMap, product.name);
    const price = Number(product.price || 0);

    return {
      id: product.id,
      name: product.name,
      shortName: shortenName(product.name),
      slug: product.slug,
      routeSlug: buildRouteSlug(capacityKw, kva, fuel, motor),
      permalink: product.permalink,
      price,
      currency: product.currency,
      formattedPrice: formatPrice(price, product.currency),
      compactPrice: compactPrice(price),
      summary: descriptionSummary(product.description),
      narrative: longDescription(product.description, product.name),
      specs,
      specMap,
      categories: product.categories,
      image: imagePath(product.images[0] || ""),
      gallery: Array.from(new Set(product.images.map(imagePath))),
      capacityKw,
      kva,
      fuel,
      fuelKey: fuel === "Gas LP / Natural" ? "gas" : "diesel",
      voltage: inferVoltage(specMap),
      motor,
      phases: inferPhases(specs),
      frequency: specMap["frecuencia"] || "60 Hz",
      warranty: specMap["garantía"] || specMap["garantia"] || "1 Año",
      panel: specMap["tablero"] || "Automático incluido",
      primeRating: specMap["cap. normal"] || "—",
      standbyRating: specMap["cap. emergencia"] || `${capacityKw} KW${kva ? ` / ${kva} KVA` : ""}`,
      segment: inferSegment(capacityKw),
      segmentKey: inferSegmentKey(capacityKw),
      useCases: inferUseCases(capacityKw),
    } satisfies Product;
  })
  .sort((left, right) => left.capacityKw - right.capacityKw);

export { products, longDescription };

export const featuredProducts = products.filter((product) =>
  [20, 110, 220, 500].includes(product.capacityKw),
);

export const cheapestProduct = [...products].sort((left, right) => left.price - right.price)[0];
export const priciestProduct = [...products].sort((left, right) => right.price - left.price)[0];

export const dieselProducts = products.filter((product) => product.fuelKey === "diesel");
export const gasProducts = products.filter((product) => product.fuelKey === "gas");

export const catalogFilters = {
  fuel: [
    { key: "todos", label: "Todos" },
    { key: "diesel", label: "Diésel" },
    { key: "gas", label: "Gas LP / Natural" },
  ],
  segment: [
    { key: "todos", label: "Toda la gama" },
    { key: "comercial", label: "Comercial · hasta 50 kW" },
    { key: "media", label: "Industrial media · 51-170 kW" },
    { key: "critica", label: "Operación crítica · 171-300 kW" },
    { key: "alta", label: "Alta demanda · 301 kW+" },
  ],
};

export const generatorComparisons = [
  {
    label: "Combustible",
    details: "Gas LP / natural para aplicaciones limpias o diésel para autonomía y carga pesada.",
  },
  {
    label: "Capacidad",
    details: "Desde respaldo comercial hasta infraestructura de alta demanda con crecimiento escalable.",
  },
  {
    label: "Control",
    details: "Configuraciones con ATS, tablero automático y monitoreo remoto para operación crítica.",
  },
  {
    label: "Aplicación",
    details: "Hoteles, salud, manufactura, construcción, retail y logística con necesidades distintas.",
  },
];
