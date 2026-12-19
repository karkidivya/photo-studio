import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Noto_Serif_Devanagari } from "next/font/google";
import SocialDock from "@/components/SocialDock";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const deva = Noto_Serif_Devanagari({
  variable: "--font-deva",
  subsets: ["devanagari"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Sagar Art & Digital Studio | Wedding photography, frames & films in Nepal",
  description:
    "Nepali wedding photography and films, handmade photo frames, wholesale frame supply and a full production house — Sagar Art & Digital Studio.",
  openGraph: {
    title: "Sagar Art & Digital Studio",
    description: "Wedding photography, frames, wholesale and films — Nepal.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0608",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${deva.variable} antialiased`}>
      <body className="min-h-full">
        {children}
        <SocialDock />
      </body>
    </html>
  );
}
