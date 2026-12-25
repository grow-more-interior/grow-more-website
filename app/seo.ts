import type { Metadata } from "next";

export const siteConfig = {
  name: "Grow More Interior",
  url: "https://www.growmoreinterior.com",
  phone: "+9779840801600",
  email: "info@growmoreinterior.com",
  address: "Uttar Dhoka, Durbar Marg, Kathmandu-2, Nepal",
  description:
    "Interior design and build company in Kathmandu: modular kitchens, wardrobes, false ceilings, full home interiors and office fit-outs.",
};

type SeoPage = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = "/hero-bg.webp",
  noIndex = false,
}: SeoPage): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  const imageUrl = image.startsWith("http") ? image : new URL(image, siteConfig.url).toString();

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    keywords: [
      "interior design company in Kathmandu",
      "interior design company in Nepal",
      "best interior design company in Kathmandu",
      "interior company Kathmandu Nepal",
      "interior design Nepal",
      "interior designer Kathmandu",
      "luxury interior design",
      "turnkey interior design",
      "modular kitchen Nepal",
      "custom furniture Nepal",
      ...keywords,
    ],
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} interior design project`,
        },
      ],
      locale: "en_NP",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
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
  };
}

export const organizationJsonLd = {
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteConfig.url}/#business`,
  name: siteConfig.name, legalName: "Grow More Interior Pvt. Ltd.", url: siteConfig.url,
  logo: `${siteConfig.url}/gm-logo.png`, image: `${siteConfig.url}/hero-bg.webp`,
  description: "Interior design and build company in Kathmandu: modular kitchens, wardrobes, false ceilings, full home interiors and office fit-outs.",
  telephone: siteConfig.phone, email: siteConfig.email, taxID: "610199783", foundingDate: "2022",
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 100 },
  address: { "@type": "PostalAddress", streetAddress: "Uttar Dhoka, Durbar Marg, Ward 2", addressLocality: "Kathmandu", addressRegion: "Bagmati", addressCountry: "NP" },
  areaServed: ["Kathmandu", "Lalitpur", "Bhaktapur"],
  founder: { "@id": `${siteConfig.url}/about#founder` },
  sameAs: ["https://www.instagram.com/growmoreinterior"],
};
export const websiteJsonLd = {
  "@type": "WebSite", "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name, url: siteConfig.url, publisher: { "@id": `${siteConfig.url}/#business` },
};
