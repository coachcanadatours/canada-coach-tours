import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileQuoteBar } from "@/components/StickyMobileQuoteBar";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Coach Canada Tours | Private Charter Bus Rental & Coach Hire Canada",
    template: "%s",
  },
  description:
    "Rent a luxury charter bus with driver anywhere in Canada. 56-passenger motorcoaches, minibuses & Sprinters across Toronto, Ottawa, Montreal, Vancouver & Calgary. A subsidiary of Canada Tours Coach LTD.",
  keywords: [
    "coach bus hire Canada",
    "charter bus rental with driver Canada",
    "private bus charter Canada",
    "Coach Canada Tours",
    "Canada Tours Coach LTD",
    "luxury motorcoach rental Canada",
  ],
  alternates: {
    canonical: SITE_CONFIG.domain,
    languages: {
      "en-CA": SITE_CONFIG.domain,
      "fr-CA": `${SITE_CONFIG.domain}/fr`,
      "x-default": SITE_CONFIG.domain,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    alternateLocale: ["fr_CA"],
    siteName: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
  },
  verification: {
    google: "LwwMOzG8qmVGPt6MlRp1kYPi-ZabG4bouRWf1dbc6Js",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NZ6S6R92"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Script
          id="gtm-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NZ6S6R92"
        />
        <JsonLd data={buildLocalBusinessSchema()} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileQuoteBar />
      </body>
    </html>
  );
}
