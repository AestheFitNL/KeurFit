import "./globals.css";
import "./keurfit-luxe.css";
import "./keurfit-intake.css";
import "./keurfit-brand.css";

import { Suspense } from "react";
import KeurFitAnalytics from "./KeurFitAnalytics";

const BASE_URL = "https://keurfit.nl";

export const metadata = {
  metadataBase: new URL(BASE_URL),

  applicationName: "KeurFit",

  title: {
    default: "Online CBR-rijbewijskeuring | KeurFit",
    template: "%s | KeurFit",
  },

  description:
    "Online CBR-rijbewijskeuring via videoconsult bij een BIG-geregistreerd arts. Voor geschikte CBR-artsenformulieren in heel Nederland. Voorafgaande beoordeling. Tarief €49 inclusief btw.",

  keywords: [
    "online CBR keuring",
    "CBR keuring online",
    "online rijbewijskeuring",
    "rijbewijskeuring via videoconsult",
    "medische rijbewijskeuring online",
    "CBR artsenformulier online",
    "CBR keuring op afstand",
    "online keuringsarts",
    "ZorgDomein CBR keuring",
    "CBR medische keuring",
    "KeurFit",
  ],

  openGraph: {
    title: "Online CBR-rijbewijskeuring | KeurFit",

    description:
      "Online medische CBR-beoordeling via videoconsult voor geschikte verwijzingen. Landelijk beschikbaar, na voorafgaande beoordeling. Tarief €49 inclusief btw.",

    siteName: "KeurFit",
    locale: "nl_NL",
    type: "website",

    images: [
      {
        url: "/keurfit-logo-v3.png",
        alt: "KeurFit - Online CBR-rijbewijskeuring",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Online CBR-rijbewijskeuring | KeurFit",

    description:
      "CBR-keuring via videoconsult voor geschikte artsenformulieren. Landelijk beschikbaar bij KeurFit.",

    images: ["/keurfit-logo-v3.png"],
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

  category: "Medische dienstverlening",
};

const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",

      "@id": `${BASE_URL}/#organisatie`,

      name: "KeurFit",

      alternateName: "KeurFit Medische Keuringen",

      url: `${BASE_URL}/`,

      logo: `${BASE_URL}/keurfit-logo-v3.png`,

      email: "info@keurfit.nl",

      description:
        "KeurFit verzorgt online medische CBR-beoordelingen via videoconsult door een BIG-geregistreerd arts, voor geschikte verwijzingen in Nederland.",

      areaServed: {
        "@type": "Country",
        name: "Nederland",
      },

      contactPoint: {
        "@type": "ContactPoint",

        contactType: "customer service",

        email: "info@keurfit.nl",

        availableLanguage: "nl",

        areaServed: "NL",
      },

      parentOrganization: {
        "@type": "Organization",

        name: "AestheFit",

        url: "https://aesthefit.nl/",

        taxID: "NL005374477B91",

        vatID: "NL005374477B91",

        identifier: {
          "@type": "PropertyValue",

          propertyID: "KVK",

          value: "99164752",
        },
      },
    },

    {
      "@type": "WebSite",

      "@id": `${BASE_URL}/#website`,

      name: "KeurFit",

      url: `${BASE_URL}/`,

      inLanguage: "nl-NL",

      publisher: {
        "@id": `${BASE_URL}/#organisatie`,
      },

      about: {
        "@id": `${BASE_URL}/#organisatie`,
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body>
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              structuredData
            ).replace(/</g, "\\u003c"),
          }}
        />

        <Suspense fallback={null}>
          <KeurFitAnalytics />
        </Suspense>
      </body>
    </html>
  );
}
