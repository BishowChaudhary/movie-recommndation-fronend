import { Helmet } from "react-helmet-async";

const SITE_NAME = "Nepali Cinema — MuvMandu";
const DEFAULT_DESCRIPTION =
  "Discover, rate and find showtimes for Nepali films. Personalized recommendations and the halls screening them near you.";

export interface SeoProps {
  title: string;
  description?: string;
  /** Absolute image URL for social cards (poster/backdrop). */
  image?: string;
  /** Canonical path, e.g. "/movie/12". */
  path?: string;
  type?: "website" | "article" | "video.movie";
  /** Optional schema.org JSON-LD object. */
  jsonLd?: Record<string, unknown>;
  noIndex?: boolean;
}

/** Per-page SEO: title, meta description, Open Graph / Twitter cards, JSON-LD. */
export function Seo({
  title,
  description = DEFAULT_DESCRIPTION,
  image,
  path,
  type = "website",
  jsonLd,
  noIndex,
}: SeoProps) {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  const url =
    typeof window !== "undefined"
      ? `${window.location.origin}${path ?? window.location.pathname}`
      : path;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      {url && <link rel="canonical" href={url} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {url && <meta property="og:url" content={url} />}
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Helmet>
  );
}
