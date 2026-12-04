export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mithfolio.vercel.app';
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/studio', '/api/'] }],
    sitemap: new URL('/sitemap.xml', baseUrl).toString(),
  };
}
