import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_SEO_ROUTES,
} from "../lib/physical-services";

export default function sitemap() {
  const baseUrl = "https://keurfit.nl";

  const onlinePages = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/online-cbr-keuring`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cbr-keuring-kosten`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/zorgdomein-code`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/hoe-werkt-online-cbr-keuring`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-diabetes`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-medicijngebruik`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-psychische-aandoeningen`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-hart-en-vaatziekten`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-epilepsie`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-meniere`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cbr-keuring-nierschade`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const legalPages = [
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/algemene-voorwaarden`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const physicalPages = PHYSICAL_SERVICES_ENABLED
    ? PHYSICAL_SEO_ROUTES.map((route) => ({
        url: `${baseUrl}${route}`,
        changeFrequency: "monthly",
        priority: 0.8,
      }))
    : [];

  return [
    ...onlinePages,
    ...physicalPages,
    ...legalPages,
  ];
}
