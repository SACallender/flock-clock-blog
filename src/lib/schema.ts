// JSON-LD schema builders. All schema objects on the site originate here.

const SITE_URL = 'https://learn.flockclock.com';
const SITE_NAME = 'Flock Clock Learn';
const ORG_NAME = 'Flock Clock';

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Simple answers for what your chickens can (and can't) eat. Practical, neighborly feeding guidance for backyard chicken keepers.",
    publisher: {
      '@type': 'Organization',
      name: ORG_NAME,
    },
  };
}

interface FAQ {
  question: string;
  answer: string;
}

export function buildFAQPageSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };
}

interface ArticleInput {
  title: string;
  description: string;
  slug: string;
  datePublished?: string;
}

export function buildArticleSchema({ title, description, slug, datePublished }: ArticleInput) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `${SITE_URL}/${slug}`,
    mainEntityOfPage: `${SITE_URL}/${slug}`,
    author: {
      '@type': 'Organization',
      name: ORG_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: ORG_NAME,
    },
  };
  if (datePublished) {
    schema.datePublished = datePublished;
  }
  return schema;
}
