import type { SiteConfig } from "@/types";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://ubuntec.com";

export const siteConfig: SiteConfig = {
  name: "Ubuntec",
  shortName: "Ubuntec",
  tagline: "Portafolio y ecosistema digital",
  description:
    "Desarrollamos soluciones de inteligencia artificial, tiendas digitales, asistencias y circuitos económicos conectados para empresas, entidades y comercios.",
  url: siteUrl,
  locale: "es_CO",
  language: "es",
  creator: "Ubuntec",
  keywords: [
    "Ubuntec",
    "inteligencia artificial",
    "marketplace",
    "VTEX",
    "financiación",
    "asistencias con IA",
    "circuito económico",
    "sector solidario",
    "B2C",
    "B2B2C",
    "B2B",
  ],
  links: {},
  contactEmail: "contacto@ubuntec.com",
};
