import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "State Karnataka";
const TAGLINE = "Democracy works better when you know who represents you.";

export const metadata: Metadata = {
  // The live address. Preview tags need full addresses, and this turns
  // "/opengraph-image" into "https://state-karnataka.vercel.app/opengraph-image".
  metadataBase: new URL("https://state-karnataka.vercel.app"),
  title: {
    default: SITE_NAME,
    template: "%s · State Karnataka",
  },
  description: "Find your MLA and MP — every Karnataka constituency, mapped.",
  // Link previews on WhatsApp, LinkedIn, Facebook and more (Open Graph).
  // The picture comes from app/opengraph-image.tsx.
  openGraph: {
    title: SITE_NAME,
    description: TAGLINE,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  // Link previews on X (Twitter): a large picture card. X uses the Open Graph picture.
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: TAGLINE,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex flex-1 flex-col">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
