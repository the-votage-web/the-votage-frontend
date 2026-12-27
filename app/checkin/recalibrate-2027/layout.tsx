import { Archivo_Black, Barlow_Condensed, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { RecalibrateSummitHero } from "@/components/events/recalibrate-summit-hero";
import "@/components/events/recalibrate-summit.css";

// Flyer wordmark face: heavy grotesk for RECALIBRATE
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

// Flyer serif: LEADERSHIP SUMMIT
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-playfair",
  display: "swap",
});

// Flyer condensed: tagline, detail band and labels
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export default function RecalibrateCheckinLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${archivoBlack.variable} ${playfair.variable} ${barlowCondensed.variable} rls-root`}
    >
      <RecalibrateSummitHero />
      {children}
      <Footer />
    </div>
  );
}
