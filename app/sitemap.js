import { getProjectSlugs } from '../src/lib/portfolioContent';

const publicRoutes = ['/', '/about', '/skills', '/experience', '/performance', '/certificates', '/projects'];

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mithfolio.vercel.app';
  const projectRoutes = (await getProjectSlugs()).map((slug) => `/projects/${slug}`);
  return [...publicRoutes, ...projectRoutes].map((route) => ({ url: new URL(route, baseUrl).toString() }));
}
