import { siteConfig } from "@/config/site";

export function StructuredData() {
  const canonicalUrl = `${siteConfig.url}/`;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: canonicalUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/ubuntec-logo.png`,
      width: 1890,
      height: 512,
    },
    image: `${siteConfig.url}/opengraph-image.png`,
    description: siteConfig.description,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
