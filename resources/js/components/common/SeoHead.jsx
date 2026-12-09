import { Head } from '@inertiajs/react';

const SITE_URL = 'https://www.ciplonpharma.in';

/**
 * Resolve a relative asset path to an absolute URL for OpenGraph / Twitter crawlers.
 */
function toAbsoluteUrl(path) {
  if (!path) {
    return `${SITE_URL}/images/ciplon_logo.png`;
  }
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/**
 * SeoHead component for dynamic page SEO, OpenGraph, Twitter Cards, and JSON-LD schema
 */
export default function SeoHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = '/images/ciplon_logo.png',
  ogType = 'website',
  schemaJson,
}) {
  const defaultTitle = 'Ciplon Pharma — WHO-GMP & ISO 9001:2015 Certified Finished Formulations';
  const defaultDesc =
    'Ciplon Pharma Private Limited is an ISO 9001:2015 certified pharmaceutical company marketing WHO-GMP finished formulations manufactured by certified leaders Walpar Wellness Pvt. Ltd. and Akums Drugs & Pharmaceuticals Ltd. (Pure & Cure Healthcare).';
  const defaultKeywords =
    'Ciplon Pharma, pharmaceutical marketing company, WHO-GMP formulations, Walpar Wellness, Akums Drugs, Pure & Cure Healthcare, PCD pharma franchise India, medicine distribution Delhi';

  const metaTitle = title
    ? title.includes('Ciplon Pharma')
      ? title
      : `${title} | Ciplon Pharma`
    : defaultTitle;
  const metaDescription = description || defaultDesc;
  const metaKeywords = keywords || defaultKeywords;
  const absoluteOgImage = toAbsoluteUrl(ogImage);

  return (
    <Head>
      <title>{metaTitle}</title>
      <meta head-key="description" name="description" content={metaDescription} />
      <meta head-key="keywords" name="keywords" content={metaKeywords} />
      <meta head-key="robots" name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      {canonicalUrl && <link head-key="canonical" rel="canonical" href={canonicalUrl} />}

      {/* Open Graph / Facebook */}
      <meta head-key="og:title" property="og:title" content={metaTitle} />
      <meta head-key="og:description" property="og:description" content={metaDescription} />
      <meta head-key="og:type" property="og:type" content={ogType} />
      {canonicalUrl && <meta head-key="og:url" property="og:url" content={canonicalUrl} />}
      <meta head-key="og:image" property="og:image" content={absoluteOgImage} />
      <meta head-key="og:site_name" property="og:site_name" content="Ciplon Pharma Private Limited" />
      <meta head-key="og:locale" property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta head-key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta head-key="twitter:title" name="twitter:title" content={metaTitle} />
      <meta head-key="twitter:description" name="twitter:description" content={metaDescription} />
      <meta head-key="twitter:image" name="twitter:image" content={absoluteOgImage} />
      <meta head-key="twitter:site" name="twitter:site" content="@ciplon_pharma" />

      {/* Structured Data (JSON-LD) */}
      {schemaJson && (
        <script
          head-key="schema-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
        />
      )}
    </Head>
  );
}
