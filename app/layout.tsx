import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans } from "next/font/google";
import { Loader, loaderScript } from "@/components/Loader";
import "./globals.css";

const display = Funnel_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sans = Funnel_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Clearview Coastal LLC | Window Cleaning & Pressure Washing, Savannah & Hilton Head",
    template: "%s | Clearview Coastal LLC",
  },
  description:
    "Window cleaning, pressure washing, glass restoration, gutter cleaning and roof debris removal for homes and businesses in Savannah, Hilton Head and the surrounding areas since 1988.",
  // Pre-launch: keep every page out of search engines. No canonical is set on purpose.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1e3f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
      </head>
      <body>
        <Loader />
        {children}
      </body>
    </html>
  );
}
