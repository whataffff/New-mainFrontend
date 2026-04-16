import type { Metadata } from "next";



export const SITE_NAME = "Лестницы 48";
export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://lest48.ru";
export const DEFAULT_DESCRIPTION =
  "Изготовление лестниц под ключ в Липецке: деревянные, металлические и комбинированные лестницы на заказ. Бесплатный замер, гарантия качества. Лестницы 48.";
export const DEFAULT_KEYWORDS = [
  "лестницы на заказ",
  "лестницы Липецк",
  "деревянные лестницы",
  "металлические лестницы",
  "лестницы под ключ",
  "изготовление лестниц",
  "лестницы для дома",
  "Лестницы 48",
].join(", ");

export const ORGANIZATION = {
  name: SITE_NAME,
  url: BASE_URL,
  logo: `${BASE_URL}/images/logo.png`,
  telephone: "+7 (920) 553-01-01",
  email: "lest48@mail.ru",
  address: {
    addressLocality: "Липецк",
    streetAddress: "ул. Петровско-разумовская, 145, оф. 34",
  },
};


export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: BASE_URL,
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    // Подставьте свои коды после регистрации в вебмастерах
    // google: "ваш-код-google",
    // yandex: "ваш-код-yandex",
  },
};


export function getSeoMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: {
  title: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const url = path ? `${BASE_URL}${path}` : BASE_URL;
  return {
    title,
    description: description ?? DEFAULT_DESCRIPTION,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description: description ?? DEFAULT_DESCRIPTION,
      url,
    },
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
  };
}

/** JSON-LD для организации (LocalBusiness) — улучшает сниппеты в поиске */
export function getJsonLdOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: ORGANIZATION.name,
    image: ORGANIZATION.logo,
    url: ORGANIZATION.url,
    telephone: ORGANIZATION.telephone,
    email: ORGANIZATION.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORGANIZATION.address.addressLocality,
      streetAddress: ORGANIZATION.address.streetAddress,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
  };
}

/** Компонент: вставляет в страницу JSON-LD для SEO */
export function RobotoJsonLd() {
  const jsonLd = getJsonLdOrganization();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
