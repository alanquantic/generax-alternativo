import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.generax.mx",
  /**
   * La arquitectura alternativa consolida rutas del sitio original.
   * Estas redirecciones evitan romper enlaces y posiciones existentes.
   */
  redirects: {
    "/generadores": "/catalogo",
    "/generadores/[slug]": "/catalogo/[slug]",
    "/tienda": "/catalogo",
    "/soluciones": "/aplicaciones",
    "/empresa": "/nosotros",
  },
  integrations: [
    sitemap({
      serialize(item) {
        const base = "https://www.generax.mx";

        if (item.url === `${base}/`) {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (item.url.includes("/catalogo/") && item.url !== `${base}/catalogo/`) {
          item.priority = 0.8;
          item.changefreq = "monthly";
        } else if (item.url.includes("/blog/")) {
          item.priority = 0.6;
          item.changefreq = "monthly";
        } else if (item.url.includes("/contacto/") || item.url.includes("/catalogo/")) {
          item.priority = 0.9;
          item.changefreq = "weekly";
        } else {
          item.priority = 0.7;
          item.changefreq = "monthly";
        }

        return item;
      },
    }),
  ],
  build: {
    format: "directory",
  },
});
