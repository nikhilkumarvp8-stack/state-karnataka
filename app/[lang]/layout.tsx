import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ScriptLock from "@/components/ScriptLock";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { I18nProvider } from "@/components/I18nProvider";
import { HTML_LANG, LANGUAGE_STORAGE_KEY, LOCALES, OG_LOCALE, localePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/server";
import { KANNADA_FONT, SITE_URL } from "@/lib/site";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "State Karnataka";

// Both languages are made ahead of time: /... in English and /kn/... in Kannada
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getDictionary();
  return {
    // The live address. Preview tags need full addresses, and this turns
    // "/opengraph-image" into "https://state-karnataka.vercel.app/opengraph-image".
    metadataBase: new URL(SITE_URL),
    title: {
      default: SITE_NAME,
      template: "%s · State Karnataka",
    },
    description: t.meta.siteDescription,
    alternates: {
      canonical: localePath(locale, "/"),
      // Tells search engines the same page exists in the other language
      languages: { en: "/", kn: "/kn", "x-default": "/" },
    },
    // Link previews on WhatsApp, LinkedIn, Facebook and more (Open Graph).
    // The picture comes from ./opengraph-image.tsx.
    openGraph: {
      title: SITE_NAME,
      description: t.meta.tagline,
      siteName: SITE_NAME,
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    },
    // Link previews on X (Twitter): a large picture card. X uses the Open Graph picture.
    twitter: {
      card: "summary_large_image",
      title: SITE_NAME,
      description: t.meta.tagline,
    },
  };
}

// Remembering the language (in the visitor's own browser only, never sent to
// the server): someone who chose Kannada and opens an English address is taken
// to the same page in Kannada. It runs before the page is drawn, so English
// doesn't flash first. Kannada addresses are never redirected, so a shared
// Kannada link always opens in Kannada.
const rememberLanguage = `try{if(localStorage.getItem(${JSON.stringify(LANGUAGE_STORAGE_KEY)})==="kn"){var l=location;l.replace("/kn"+(l.pathname==="/"?"":l.pathname)+l.search+l.hash)}}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, t } = await getDictionary();
  return (
    <html
      lang={HTML_LANG[locale]}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {locale === "en" && <script dangerouslySetInnerHTML={{ __html: rememberLanguage }} />}
        {/* Kannada pages ask for their font straight away, so the text doesn't jump when it arrives */}
        {locale === "kn" && <link rel="preload" href={KANNADA_FONT} as="font" type="font/woff2" crossOrigin="anonymous" />}
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider locale={locale} t={t}>
          {/* Hidden until reached with the Tab key: lets keyboard users jump past the menu */}
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:font-semibold focus:text-white focus:outline-4 focus:outline-offset-2 focus:outline-brand-gold"
          >
            {t.nav.skip}
          </a>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="scroll-mt-28 outline-none flex flex-1 flex-col">{children}</main>
          <SiteFooter />
        </I18nProvider>
        <ScriptLock />
      </body>
    </html>
  );
}
