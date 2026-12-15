import type { SiteConfig } from "@/types";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://ubuntec-landing.vercel.app";

export const siteConfig: SiteConfig = {
  name: "Ubuntec",
  shortName: "Ubuntec",
  tagline: "Inteligencia artificial, comercio digital y soluciones tecnológicas",
  description:
    "Conectamos inteligencia artificial, comercio digital y financiación para impulsar negocios y transformar organizaciones. Descubre nuestras soluciones tecnológicas, asistentes inteligentes y ecosistemas digitales.",
  url: siteUrl,
  locale: "es_CO",
  language: "es-CO",
  creator: "Ubuntec",
  keywords: [
    "Ubuntec",
    "inteligencia artificial",
    "comercio digital",
    "soluciones tecnológicas",
    "asistentes inteligentes",
    "ecosistemas digitales",
    "financiación digital",
    "marketplace",
    "circuito económico",
    "transformación digital",
    "B2C",
    "B2B2C",
    "B2B",
    "Colombia",
  ],
  links: {},
  contactEmail: "contacto@ubuntec.com",
};
