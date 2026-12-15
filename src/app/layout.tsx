import type { Metadata, Viewport } from "next";
import { Footer, Navbar } from "@/components/layout";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteConfig } from "@/config/site";
import { fontPrimary, fontVariables } from "@/lib/fonts";
import { baseMetadata, baseViewport } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("ubuntec-theme");if(t!=="dark"&&t!=="light"){var h=new Date().getHours();t=(h>=6&&h<19)?"light":"dark";}if(t==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      suppressHydrationWarning
      className={`${fontVariables} ${fontPrimary.className} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <StructuredData />
      </head>
      <body
        className={`${fontPrimary.className} min-h-full flex flex-col bg-background text-foreground font-sans transition-colors duration-300`}
      >
        <ThemeProvider>
          <MotionProvider>
            <Navbar />
            {children}
            <Footer />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
