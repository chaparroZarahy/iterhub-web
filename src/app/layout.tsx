import type { Metadata, Viewport } from "next";
import { Footer, Navbar } from "@/components/layout";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/config/site";
import { fontForum, fontVariables } from "@/lib/fonts";
import { baseMetadata, baseViewport } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      className={`${fontVariables} ${fontForum.className} h-full antialiased`}
    >
      <body
        className={`${fontForum.className} min-h-full flex flex-col bg-background text-foreground font-sans`}
      >
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
