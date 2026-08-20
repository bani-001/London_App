import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, JetBrains_Mono, Caveat } from "next/font/google";
// CSS is loaded by Next.js; the project does not currently provide a TypeScript declaration for it.
// @ts-expect-error -- side-effect CSS import handled by the Next.js bundler
import "./globals.css";
import { LondonProvider } from "@/lib/storage/store";
import { AmbientShaderBg } from "@/components/canvas/ambient-shader-bg";
import { LondonAvatarWidget } from "@/components/features/avatar/london-avatar-widget";
import { CommandPalette } from "@/components/features/navigation/command-palette";
import { Toaster } from "sonner";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "London — Personal Command Center",
  description: "Tactile Vintage Travel Study & Cartographic Command Center for Solo Developers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${fraunces.variable} ${ibmPlex.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="bg-primary-dark text-on-surface antialiased min-h-screen relative font-body-md overflow-x-hidden">
        <LondonProvider>
          <AmbientShaderBg />
          {children}
          <LondonAvatarWidget />
          <CommandPalette />
          <Toaster
            position="bottom-left"
            toastOptions={{
              style: {
                background: "#1F2D4A",
                color: "#e4e2e4",
                border: "1px solid #B08D57",
                fontFamily: "var(--font-ibm-plex)",
              },
            }}
          />
        </LondonProvider>
      </body>
    </html>
  );
}
