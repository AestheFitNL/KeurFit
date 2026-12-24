import "./globals.css";
import "./keurfit-luxe.css";
import "./keurfit-intake.css";
import "./keurfit-brand.css";

export const metadata = {
  metadataBase: new URL("https://keurfit.nl"),

  applicationName: "KeurFit",

  title: {
    default: "Online CBR-rijbewijskeuring | KeurFit",
    template: "%s | KeurFit",
  },

  description:
    "Online CBR-rijbewijskeuring via videoconsult bij een BIG-geregistreerd arts. Voor geschikte CBR-artsenformulieren in heel Nederland. Voorafgaande beoordeling. Tarief €49.",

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

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Online CBR-rijbewijskeuring | KeurFit",
    description:
      "Online medische CBR-beoordeling via videoconsult voor geschikte verwijzingen. Landelijk beschikbaar, na voorafgaande beoordeling. Tarief €49.",
    url: "https://keurfit.nl/",
    siteName: "KeurFit",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/keurfit-logo.png",
        alt: "KeurFit - Online CBR-rijbewijskeuring",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Online CBR-rijbewijskeuring | KeurFit",
    description:
      "CBR-keuring via videoconsult voor geschikte artsenformulieren. Landelijk beschikbaar bij KeurFit.",
    images: ["/keurfit-logo.png"],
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
      "@id": "https://keurfit.nl/#organisatie",
      name: "KeurFit",
      url: "https://keurfit.nl/",
      logo: "https://keurfit.nl/keurfit-logo.png",
      description:
        "KeurFit verzorgt online medische CBR-beoordelingen via videoconsult voor geschikte verwijzingen in Nederland.",
      areaServed: {
        "@type": "Country",
        name: "Nederland",
      },
      parentOrganization: {
        "@type": "Organization",
        name: "AestheFit",
        url: "https://aesthefit.nl/",
        taxID: "NL005374477B91",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://keurfit.nl/#website",
      name: "KeurFit",
      url: "https://keurfit.nl/",
      inLanguage: "nl-NL",
      publisher: {
        "@id": "https://keurfit.nl/#organisatie",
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
            __html: JSON.stringify(structuredData).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
      </body>
    </html>
  );
}
