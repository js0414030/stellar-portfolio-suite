import { Helmet } from 'react-helmet-async';
import { usePersonalInfo } from '@/hooks/usePersonalInfo';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEOHead = ({ 
  title,
  description,
  keywords = "full stack developer, web developer, react developer, node.js, typescript, ui/ux designer",
  image,
  url,
  type = "website"
}: SEOHeadProps) => {
  const { personalInfo } = usePersonalInfo();
  const author = personalInfo?.full_name || 'Portfolio';
  const fullTitle = title
    ? (title.includes(author) ? title : `${title} | ${author}`)
    : `${author} - ${personalInfo?.tagline || 'Portfolio'}`;
  const pageDescription = description || personalInfo?.description || 'Explore my portfolio, experience, and work.';
  const canonicalUrl = url || `${window.location.origin}${window.location.pathname}`;
  const imageUrl = image || personalInfo?.profile_image_url;

  return (
    <Helmet>
      {/* Basic SEO */}
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      <meta property="og:site_name" content={author} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={pageDescription} />
      {imageUrl && <meta property="twitter:image" content={imageUrl} />}

      {/* Additional */}
      <meta name="theme-color" content="#7c3aed" />
      <meta name="msapplication-TileColor" content="#7c3aed" />
    </Helmet>
  );
};

export default SEOHead;