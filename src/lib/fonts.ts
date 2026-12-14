import { Forum, Inter, JetBrains_Mono, Manrope } from "next/font/google";

export const fontHeading = Forum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-forum",
  display: "block",
  preload: true,
  adjustFontFallback: false,
  fallback: ["serif"],
});

export const fontSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const fontButton = Inter({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = [
  fontHeading.variable,
  fontSans.variable,
  fontButton.variable,
  fontMono.variable,
].join(" ");
