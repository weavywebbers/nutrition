import { FaqItem, PROGRAMS, SERVICES, SITE } from "./site-data";

export function buildHomeJsonLd() {
  const baseUrl = SITE.url.replace(/\/$/, "");

  const dietitianPerson = {
    "@type": ["Person", "Dietitian"],
    "@id": `${baseUrl}/#practitioner`,
    name: SITE.practitioner.name,
    jobTitle: SITE.practitioner.role,
    email: SITE.practitioner.email,
    image: `${baseUrl}${SITE.practitioner.portrait}`,
    url: baseUrl,
    sameAs: [SITE.practitioner.instagramUrl],
    hasCredential: SITE.practitioner.credentials.map((cred) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certificate",
      name: cred,
    })),
    knowsAbout: SERVICES.map((s) => s.title),
    worksFor: { "@id": `${baseUrl}/#business` },
  };

  const medicalBusiness = {
    "@type": "MedicalBusiness",
    "@id": `${baseUrl}/#business`,
    name: SITE.name,
    url: baseUrl,
    email: SITE.practitioner.email,
    description: SITE.description,
    image: `${baseUrl}${SITE.practitioner.portrait}`,
    medicalSpecialty: "DietNutrition",
    areaServed: "IN",
    founder: { "@id": `${baseUrl}/#practitioner` },
    knowsAbout: SERVICES.map((s) => s.title),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nutrition Programs",
      itemListElement: PROGRAMS.map((program) => ({
        "@type": "Offer",
        name: program.name,
        description: program.tagline,
        url: `${baseUrl}/book?program=${program.id}`,
        category: "Nutrition Consultation",
      })),
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [dietitianPerson, medicalBusiness],
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = SITE.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(params: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  image: string;
}) {
  const baseUrl = SITE.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    datePublished: params.publishedAt,
    dateModified: params.publishedAt,
    image: `${baseUrl}${params.image}`,
    mainEntityOfPage: `${baseUrl}/blog/${params.slug}`,
    author: {
      "@type": "Person",
      name: SITE.practitioner.name,
      jobTitle: SITE.practitioner.role,
    },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: baseUrl,
    },
  };
}
