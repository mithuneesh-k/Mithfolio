import { getSiteUrl } from '../src/lib/siteUrl';

export default function robots() {
  const baseUrl = getSiteUrl();
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/studio', '/api/'] }],
    sitemap: new URL('/sitemap.xml', baseUrl).toString(),
  };
}
