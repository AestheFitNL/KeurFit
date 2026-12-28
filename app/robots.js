export default function robots() {
  const privateRoutes = [
    "/api",
    "/beheer",
    "/admin",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privateRoutes,
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: privateRoutes,
      },
      {
        userAgent: "GPTBot",
        disallow: "/",
      },
    ],

    sitemap: "https://keurfit.nl/sitemap.xml",

    host: "https://keurfit.nl",
  };
}
