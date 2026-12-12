export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/beheer/",
          "/admin/",
          "/_next/",
        ],
      },
    ],

    sitemap: "https://keurfit.nl/sitemap.xml",

    host: "https://keurfit.nl",
  };
}
