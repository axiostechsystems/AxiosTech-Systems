import { company, services, faqItems } from "./site";

const DEFAULT_SITE_URL = "https://axiostech-systems.vercel.app";

export const siteUrl = (
  import.meta.env.VITE_SITE_URL ?? DEFAULT_SITE_URL
).replace(/\/$/, "");

export const seo = {
  title:
    "AxiosTech Systems | Sites, Landing Pages e Software Sob Medida em São Paulo",
  description:
    "Desenvolvemos sites, landing pages, sistemas e softwares sob medida para empresas no Brasil. AxiosTech Systems — São Paulo, SP. Orçamento em até 24h.",
  keywords: [
    "AxiosTech Systems",
    "desenvolvimento de sites",
    "landing pages",
    "software sob medida",
    "sistemas web",
    "desenvolvimento web São Paulo",
    "agência de sites",
    "e-commerce",
    "manutenção de sites",
  ],
  author: company.name,
  locale: "pt_BR",
  ogImage: "/og-image.jpg",
  ogImageAlt:
    "AxiosTech Systems — Sites, landing pages e software sob medida em São Paulo",
  geoRegion: "BR-SP",
  geoPlace: "São Paulo",
  entitySummary:
    "AxiosTech Systems é uma empresa de desenvolvimento de software em São Paulo, Brasil, especializada em sites, landing pages, sistemas web e software sob medida.",
  sameAs: [] as string[],
} as const;

export function absoluteUrl(path = ""): string {
  if (!path || path === "/") return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    url: siteUrl,
    logo: absoluteUrl("/logo-axiostech-systems.png"),
    image: absoluteUrl(seo.ogImage),
    description: seo.entitySummary,
    email: company.email,
    telephone: `+${company.phoneRaw}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: [
      { "@type": "Country", name: "Brasil" },
      { "@type": "City", name: "São Paulo" },
    ],
    ...(seo.sameAs.length > 0 ? { sameAs: seo.sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: company.name,
    url: siteUrl,
    description: seo.description,
    inLanguage: "pt-BR",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function buildServiceSchemas() {
  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: "Brasil" },
    serviceType: service.title,
  }));
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(),
      buildWebSiteSchema(),
      ...buildServiceSchemas(),
      buildFaqSchema(),
    ],
  };
}
