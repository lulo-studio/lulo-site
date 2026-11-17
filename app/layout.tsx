import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Familjen_Grotesk } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";

// Typsnitten laddas ner vid bygget och ligger på vår egen server (inga anrop till Google från besökaren)
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-display",
});

const body = Familjen_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const description =
  "LuLo bygger snabba och tydliga hemsidor åt hantverkare, butiker och andra små företag i Göteborg med omnejd.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "LuLo – Hemsidor för små företag", template: "%s | LuLo" },
  description,
  // Hur sidan ser ut när länken delas (bilden skapas av app/opengraph-image.tsx)
  openGraph: {
    type: "website",
    locale: "sv_SE",
    siteName: "LuLo",
    title: "LuLo – Hemsidor för små företag",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#123A31" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#innehall">Hoppa till innehållet</a>
        <Nav />
        <main className="wrap" id="innehall" tabIndex={-1}>
          {children}
          <Contact />
          <Footer />
        </main>
      </body>
    </html>
  );
}
