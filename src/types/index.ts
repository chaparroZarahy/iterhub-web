export type SectionId =
  | "inicio"
  | "nosotros"
  | "modelos"
  | "inteligencia-artificial"
  | "asistencias"
  | "marketplace"
  | "circuito"
  | "experiencia";

export type ButtonVariant =
  | "primary"
  | "brand"
  | "outline"
  | "outlineLight"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

export interface NavItem {
  label: string;
  href: string;
  sectionId: SectionId;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  language: string;
  creator: string;
  keywords: string[];
  links: {
    linkedin?: string;
  };
  contactEmail: string;
}

export interface SeoMetadataInput {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}

export interface SectionBaseProps {
  id?: SectionId;
  className?: string;
}

export interface BusinessModelItem {
  id: string;
  code: "B2C" | "B2B2C" | "B2B";
  target: string;
  blurb: string;
  exampleTitle: string;
  exampleSummary: string;
}

export interface AiLineItem {
  id: string;
  title: string;
  shortDescription: string;
  categoryLabel: string;
  detailTitle: string;
  detailDescription: string;
  bullets: readonly string[];
}

export interface ChatMessageItem {
  side: "person" | "agent";
  content: string;
}

export interface AssistanceScenario {
  id: string;
  iconKey: "shopping" | "service" | "support";
  title: string;
  subtitle: string;
  chatTitle: string;
  chatFoot: string;
  messages: readonly ChatMessageItem[];
}

export interface MarketplaceStage {
  id: string;
  stepNumber: string;
  label: string;
  bannerTitle: string;
  bannerDescription: string;
}

export type CircuitNodeId = "client" | "store" | "merchant" | "entity";
export type CircuitLinkStyle = "operation" | "money";

export interface CircuitNodeInfo {
  id: CircuitNodeId;
  label: string;
  role: string;
  x: number;
  y: number;
}

export interface CircuitStepItem {
  id: string;
  shortLabel: string;
  title: string;
  description: string;
  area: string;
  badge: string;
  detail: string;
  value?: string;
  iconKind: "catalog" | "cart" | "finance" | "delivery" | "payment";
  links: readonly (readonly [CircuitNodeId, CircuitNodeId, CircuitLinkStyle])[];
}

export interface ExperienceCaseItem {
  id: string;
  category: string;
  title: string;
  description: string;
}
