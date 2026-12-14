import { getProjectSlugs } from '../src/lib/portfolioContent';
import { getSiteUrl } from '../src/lib/siteUrl';

const publicRoutes = ['/', '/about', '/skills', '/experience', '/performance', '/certificates', '/projects'];

export default async function sitemap() {
  const baseUrl = getSiteUrl();
  const projectRoutes = (await getProjectSlugs()).map((slug) => `/projects/${slug}`);
  return [...publicRoutes, ...projectRoutes].map((route) => ({ url: new URL(route, baseUrl).toString() }));
}
