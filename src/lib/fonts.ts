import { Bricolage_Grotesque } from "next/font/google";

export const fontPrimary = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: "normal",
  variable: "--font-bricolage",
  display: "block",
  preload: true,
  adjustFontFallback: false,
  fallback: ["sans-serif"],
});

export const fontHeading = fontPrimary;

export const fontVariables = fontPrimary.variable;
