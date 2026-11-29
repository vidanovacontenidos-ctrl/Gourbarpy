import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { SchemaOrg } from "@/components/SchemaOrg";
import { AppProvider } from "@/components/providers/AppProvider";
import { TYPE_QUERY_PARAM, TYPE_STORAGE_KEY, typeOptions } from "@/lib/typography";

// Aplica la tipografía elegida (URL ?tipo= o localStorage) antes del primer pintado.
const typeScript = `(function(){try{var ok=${JSON.stringify(typeOptions.map((o) => o.id))};var q=new URLSearchParams(location.search).get("${TYPE_QUERY_PARAM}");var s=null;try{s=localStorage.getItem("${TYPE_STORAGE_KEY}")}catch(e){}var t=ok.indexOf(q)>-1?q:(ok.indexOf(s)>-1?s:null);if(t){document.documentElement.setAttribute("data-type",t);try{localStorage.setItem("${TYPE_STORAGE_KEY}",t)}catch(e){}}}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: "#120f0e",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} Gastrobar | ${site.tagline} · ${site.address.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "GourBar",
    "GourBar Paraguay",
    "gastrobar Paraguay",
    "hamburguesas Paraguay",
    "pizzas Paraguay",
    "picadas para compartir",
    "lomito completo",
    "paninis y calzones",
    "delivery hamburguesas",
  ],
  authors: [{ name: "VDNconsulting by Cesar Notario" }],
  creator: "VDNconsulting",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GourBar — Cocina de fuego lento con alma de familia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  formatDetection: { telephone: true, address: true, email: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-PY" data-type={site.defaultType} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: typeScript }} />
      </head>
      <body>
        <SchemaOrg />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
