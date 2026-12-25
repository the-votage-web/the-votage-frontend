import { Archivo_Black, Barlow_Condensed, Playfair_Display } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import "@/components/events/recalibrate-summit.css";
import "@/components/events/recalibrate-landing.css";

// Flyer wordmark face — heavy grotesk for RECALIBRATE
const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

// Flyer serif — LEADERSHIP SUMMIT, editorial accents
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

// Flyer condensed — taglines, labels and statistics
const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export default function RecalibrateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${archivoBlack.variable} ${playfair.variable} ${barlowCondensed.variable} rls-root rll-root`}
    >
      {children}
      <Footer />
    </div>
  );
}
