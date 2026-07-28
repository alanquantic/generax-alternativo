# GENERAX — versión alternativa

Segunda versión del sitio de GENERAX: **misma información y mismo logo**, con
una arquitectura de información distinta, otro lenguaje visual y un **blog de 5
artículos** construidos con el contenido ya publicado.

Stack idéntico al original (Astro 5 estático + `@astrojs/sitemap`), para que el
deploy y el flujo de trabajo no cambien.

---

## Qué cambia respecto al sitio actual

### 1. Arquitectura de información

El sitio original reparte los equipos entre tres secciones (`Tienda`,
`Generadores`, `Transformadores`) y separa `Soluciones` de `Servicios`. Aquí se
consolida:

| Sitio original | Versión alternativa |
| --- | --- |
| `/tienda/` + `/generadores/` | `/catalogo/` — un solo catálogo con comparador filtrable |
| `/generadores/[slug]/` | `/catalogo/[slug]/` — ficha con hoja de especificación fija |
| `/transformadores/` | `/transformadores/` (se mantiene, con guía técnica ampliada) |
| `/soluciones/` | `/aplicaciones/` — sectores **y** modos de operación en una sola página |
| `/servicios/` | `/servicios/` |
| `/empresa/` | `/nosotros/` |
| — | `/blog/` y `/blog/[slug]/` — **nuevo** |
| `/contacto/` | `/contacto/` |

Las rutas antiguas siguen resolviendo: `astro.config.mjs` declara redirecciones
`/generadores → /catalogo`, `/generadores/[slug] → /catalogo/[slug]`,
`/tienda → /catalogo`, `/soluciones → /aplicaciones` y `/empresa → /nosotros`.

### 2. Acomodo y estructura de página

- **Header**: barra utilitaria oscura + navegación sticky sobre papel, con
  subrayado activo. (El original usa una tarjeta blanca redondeada flotante.)
- **Portada**: no repite el patrón «texto a la izquierda / foto a la derecha»
  del sitio actual. Es una **portada tipográfica**: titular a todo el ancho del
  contenedor, lede y CTAs en una fila inferior, **riel de métricas** separado
  por filetes, **banda de imagen a sangre** de borde a borde con la cinta de
  confianza sobre un degradado oscuro, y un **eje de capacidades** interactivo.
- **Eje de capacidades** (`CapacityScale.astro`): escala logarítmica de 20 kW a
  500 kW con los 9 equipos como puntos clicables —capacidad y precio— y las
  etiquetas alternando arriba/abajo para que no colisionen. Funciona como
  selector de entrada al catálogo. En móvil se desplaza horizontalmente.
- **Páginas interiores**: mantienen el `masthead` a dos columnas, de modo que la
  portada tiene su propio tratamiento y no se repite en todo el sitio.
- **Catálogo como tabla de datos**: la gama completa es comparable de un
  vistazo (capacidad, combustible, voltaje, motor, capacidad normal, precio),
  con filtros por combustible y segmento que actúan a la vez sobre la tabla y
  sobre las fichas. El original solo ofrece rejilla de tarjetas.
- **Sectores y servicios como listas numeradas** con reglas horizontales, no
  como rejilla de tarjetas.
- **Proceso de atención como timeline numerado**.
- **Ficha de producto a dos columnas**: contenido a la izquierda y hoja de
  especificación *sticky* a la derecha con precio, capacidad normal y de
  emergencia, fases, tablero y garantía.
- **Secciones numeradas** (`01 ·`, `02 ·` …) con encabezado a dos columnas.

### 3. Lenguaje visual

| | Original | Alternativa |
| --- | --- | --- |
| Fondo | Degradado oscuro → claro | Papel cálido `#f2f1ed` con bandas oscuras como puntuación |
| Tipografía | Space Grotesk + IBM Plex Sans | Archivo + IBM Plex Mono (datos y etiquetas) |
| Formas | Radios de 16–24 px, píldoras | Esquinas rectas (4–8 px), filetes de 1 px |
| Superficies | Tarjetas con sombra | Rejillas divididas por líneas, tablas, listas |

El naranja de marca (`#ff8f1f`), el logo y todas las fotografías se conservan.

#### Logo con transparencia

`generax-logo.png` es un PNG de paleta con **fondo blanco opaco** (81 % de sus
píxeles). Sobre el papel `#f2f1ed` se recortaba una caja blanca alrededor del
logo, y en el footer el filtro `brightness(0) invert(1)` volvía blanco tanto el
fondo como las letras.

Se generó `generax-logo-alpha.png`: se reescribieron `PLTE` y `tRNS` asumiendo
que cada color de la paleta es tinta compuesta sobre blanco
(`P = C·a + 255·(1−a)`), estimando el alfa con el canal más oscuro y
desmultiplicando para recuperar el color puro. Resultado:

- fondo y contraformas de las letras completamente transparentes;
- color idéntico al original sobre fondos claros;
- mismo peso (29 KB) y mismas dimensiones, sigue siendo PNG de paleta;
- el footer ahora sí muestra el logotipo en blanco sobre el fondo oscuro.

El archivo original se conserva sin tocar y sigue referenciado en
`siteConfig.logoOriginal`.

### 4. Blog

Cinco artículos en `src/data/blog.ts`, redactados **exclusivamente** con
información ya presente en el sitio (catálogo, FAQ, tipos de transformador,
sectores, modos de operación, servicios e historia de la empresa):

1. `como-elegir-la-capacidad-de-un-generador` — Cómo elegir la capacidad correcta
2. `diesel-o-gas-lp-natural-que-combustible-conviene` — Diésel o gas LP / natural
3. `tipos-de-transformadores-industriales` — Distribución, pedestal, poste y tipo seco
4. `energia-de-respaldo-por-industria` — Seis sectores y cuatro modos de operación
5. `del-dimensionamiento-a-la-postventa` — Servicios y proceso de atención

Cada artículo incluye índice lateral *sticky*, tablas, callouts, bloques que
renderizan el catálogo real desde `catalog.ts`, FAQ propio con `FAQPage` y
enlaces de vuelta al catálogo, aplicaciones o servicios.

### 5. Lo que se conserva igual

- Todos los textos comerciales, FAQ, especificaciones y precios del sitio actual.
- Logo, paleta de acento y fotografías (`public/media/`).
- Teléfono `+52 81 1550 3100` y WhatsApp `+52 81 2411 8539`, con los mismos
  mensajes precargados por contexto.
- Formulario que arma el mensaje y abre WhatsApp, con captura de atribución UTM.
- Medición GA4 (`G-MJF9L16MPS`): `page_view` con `content_group`,
  `whatsapp_cta_click`, `phone_click`, `generate_lead`, `view_item`,
  `faq_expand`, `scroll_depth`, `cta_click`; se añade `catalog_filter`.
- Datos estructurados: Organization, WebSite, LocalBusiness, WebPage,
  BreadcrumbList, Service, FAQPage, ItemList, Product, OfferCatalog; se añaden
  Blog y BlogPosting.
- `robots.txt`, `sitemap-index.xml` y soporte para `PUBLIC_GTM_ID`.

---

## Desarrollo

```bash
npm install
```

```bash
npm run dev
```

Preview local: `http://localhost:4321/`

## Build

```bash
npm run build
```

El sitio estático queda en `dist/` (22 páginas + redirecciones).

## Deploy en Vercel

- Framework Preset: `Astro`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`
- Variable opcional: `PUBLIC_GTM_ID`

## Estructura

```
src/
  data/
    site.ts        Configuración, navegación, copys y FAQ
    catalog.ts     Parseo de products.json → 9 equipos con specs derivadas
    blog.ts        Los 5 artículos como bloques tipados
    schema.ts      Generadores de JSON-LD
    products.json  Export del catálogo original
  components/      SiteHeader, SiteFooter, SectionHead, MetricRail,
                   CapacityScale, IndexList, EquipTable, EquipCard, QuoteForm,
                   FaqBlock, PostRow, CtaStrip, Crumbs, WhatsAppFab
  layouts/         BaseLayout.astro
  pages/           index, catalogo/, transformadores, aplicaciones, servicios,
                   nosotros, blog/, contacto, robots.txt.ts
  styles/          global.css
public/media/      Logo y fotografías (idénticas al sitio original)
```

## Añadir un artículo

Agrega un objeto al arreglo `posts` de `src/data/blog.ts`. Los bloques
disponibles son `p`, `h2`, `h3`, `ul`, `ol`, `quote`, `note`, `table` y
`catalog` (este último renderiza la tabla real de equipos filtrada por
`todos`, `diesel` o `gas`). El índice lateral, el schema `BlogPosting` y la
ruta estática se generan solos.
