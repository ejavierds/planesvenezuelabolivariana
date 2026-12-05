import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { GITHUB_REPO_URL, getSiteUrl } from "@/lib/siteUrl";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Venezuela Planificada en Revolución | Atlas Estratégico Dual (2025–2036)",
    template: "%s | Venezuela Planificada en Revolución",
  },
  description:
    "Atlas Estratégico Dual interactivo sobre la Ley Orgánica del Plan de la Patria de las 7 Grandes Transformaciones (2025–2031) y el Plan Venezuela Renace (2026–2036). Datos verificados, gráficos SVG, centro documental oficial y laboratorio integrador.",
  keywords: [
    "Venezuela Planificada en Revolución",
    "Plan de la Patria 7T",
    "Plan Venezuela Renace",
    "7 Grandes Transformaciones",
    "Política Pública Venezuela",
    "Reconstrucción Venezuela 2026-2036",
  ],
  authors: [{ name: "@ejavierds", url: GITHUB_REPO_URL }],
  openGraph: {
    type: "website",
    locale: "es_VE",
    alternateLocale: ["en_US"],
    url: siteUrl,
    siteName: "Venezuela Planificada en Revolución",
    title: "Venezuela Planificada en Revolución — Atlas Estratégico Dual",
    description:
      "Explora la Ley Orgánica del Plan de la Patria 7T (2025–2031) y el Plan Venezuela Renace (2026–2036) en un portal cívico interactivo con visor documental oficial.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Venezuela Planificada en Revolución",
    description:
      "Atlas Estratégico Dual: Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036).",
  },
  robots: {
    index: true,
    follow: true,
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
        url: siteUrl,
        name: "Venezuela Planificada en Revolución",
        description:
          "Atlas Estratégico Dual: Ley Orgánica del Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)",
        inLanguage: ["es", "en"],
      },
      {
        "@type": "GovernmentService",
        "@id": `${siteUrl}/#service`,
        name: "Atlas Cívico de Planificación Estratégica de Venezuela",
        serviceType: "Información pública sobre planificación nacional y desarrollo socioeconómico",
        areaServed: {
          "@type": "Country",
          name: "República Bolivariana de Venezuela",
        },
        audience: {
          "@type": "Audience",
          audienceType: "Ciudadanía, Comunas, Academia, Diáspora, Emprendedores, Inversionistas y Organismos Multilaterales",
        },
        url: siteUrl,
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
