// Single source of truth for the Amazon Associates affiliate tag.
// Every outbound Amazon link in the site must go through this helper.

const AFFILIATE_TAG = 'survivalge0e6-20';

export function buildAmazonSearchURL(term: string): string {
  const q = encodeURIComponent(term);
  return `https://www.amazon.com/s?k=${q}&tag=${AFFILIATE_TAG}`;
}
