import {
  PHYSICAL_SERVICES_ENABLED,
  PHYSICAL_SEO_ROUTES,
} from "../lib/physical-services";

const BASE_URL = "https://keurfit.nl";

export default function sitemap() {
  const onlinePages = [
    {
      url: `${BASE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/online-cbr-keuring`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/cbr-keuring-kosten`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/zorgdomein-code`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/hoe-werkt-online-cbr-keuring`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-diabetes`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-medicijngebruik`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-psychische-aandoeningen`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-hart-en-vaatziekten`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-epilepsie`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-meniere`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/cbr-keuring-nierschade`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const legalPages = [
    {
      url: `${BASE_URL}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/algemene-voorwaarden`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/cookies`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const physicalPages = PHYSICAL_SERVICES_ENABLED
    ? PHYSICAL_SEO_ROUTES.map((route) => ({
        url: `${BASE_URL}${route}`,
        changeFrequency: "monthly",
        priority: 0.8,
      }))
    : [];

  const allPages = [
    ...onlinePages,
    ...physicalPages,
    ...legalPages,
  ];

  return Array.from(
    new Map(
      allPages.map((page) => [page.url, page])
    ).values()
  );
}
