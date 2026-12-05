import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { CREATOR_LINKTREE_URL, getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();
const canonicalUrl = `${siteUrl}/`;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: {
    default: "Venezuela Planificada en Revolución | Atlas Estratégico Dual (2025–2036)",
    template: "%s | Venezuela Planificada en Revolución",
  },
  description:
    "Atlas Estratégico Dual interactivo sobre la Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones (2025–2031) y el Plan Venezuela Renace (2026–2036). Datos verificados, gráficos interactivos, centro documental oficial y laboratorio integrador.",
  applicationName: "Venezuela Planificada en Revolución",
  keywords: [
    "Venezuela Planificada en Revolución",
    "Plan de la Patria 7T",
    "Plan Venezuela Renace",
    "7 Grandes Transformaciones",
    "Política Pública Venezuela",
    "Reconstrucción Venezuela 2026-2036",
  ],
  authors: [{ name: "@ejavierds", url: CREATOR_LINKTREE_URL }],
  creator: "@ejavierds",
  publisher: "Venezuela Planificada en Revolución",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      "es-VE": canonicalUrl,
      "en-US": canonicalUrl,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    url: canonicalUrl,
    siteName: "Venezuela Planificada en Revolución",
    title: "Venezuela Planificada en Revolución — Atlas Estratégico Dual",
    description:
      "Explora la Ley Orgánica del Plan de la Patria 7T (2025–2031) y el Plan Venezuela Renace (2026–2036): metas verificadas, proyecciones 2025–2036, laboratorio 7×4 y centro documental PDF.",
    images: [
      {
        url: `${siteUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Venezuela Planificada en Revolución — Atlas Estratégico Dual: Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ejavierds",
    creator: "@ejavierds",
    title: "Venezuela Planificada en Revolución | Atlas Estratégico Dual",
    description:
      "Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036): KPIs verificados, matriz de convergencia 7×4, proyecciones macro y PDFs oficiales.",
    images: [
      {
        url: `${siteUrl}/twitter-image`,
        width: 1200,
        height: 630,
        alt: "Venezuela Planificada en Revolución — Tarjeta de Metadatos Social",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    title: "Venezuela Planificada",
    statusBarStyle: "default",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "og:see_also": CREATOR_LINKTREE_URL,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

const themeInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem('vp_theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    var scale = localStorage.getItem('vp_font_scale');
    if (scale === 'sm' || scale === 'md' || scale === 'lg') {
      root.classList.add('font-scale-' + scale);
    } else {
      root.classList.add('font-scale-md');
    }
    if (localStorage.getItem('vp_high_contrast') === 'true') {
      root.classList.add('high-contrast');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: canonicalUrl,
        name: "Venezuela Planificada en Revolución",
        description:
          "Atlas Estratégico Dual: Ley Orgánica del Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)",
        inLanguage: ["es", "en"],
        creator: {
          "@type": "Person",
          name: "@ejavierds",
          url: CREATOR_LINKTREE_URL,
        },
      },
      {
        "@type": "GovernmentService",
        "@id": `${siteUrl}/#service`,
        name: "Portal de Planificación Estratégica de Venezuela",
        serviceType: "Información pública sobre planificación nacional y desarrollo socioeconómico",
        areaServed: {
          "@type": "Country",
          name: "República Bolivariana de Venezuela",
        },
        audience: {
          "@type": "Audience",
          audienceType:
            "Ciudadanía, Comunas, Academia, Diáspora, Emprendedores, Inversionistas y Organismos Multilaterales",
        },
        url: canonicalUrl,
      },
    ],
  };

  return (
    <html lang="es" suppressHydrationWarning className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-renace/20 selection:text-slateInk dark:selection:bg-sky-400/30 dark:selection:text-slate-100">
        {children}
      </body>
    </html>
  );
}
