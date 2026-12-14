import { Forum } from "next/font/google";

export const fontForum = Forum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-forum",
  display: "block",
  preload: true,
  adjustFontFallback: false,
  fallback: ["serif"],
});

export const fontHeading = fontForum;

export const fontVariables = fontForum.variable;
