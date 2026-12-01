import App from '../../src/App';
import { getPortfolioContent } from '../../src/lib/portfolioContent';

const pageMetadata = {
  '/': ['Mithuneesh Kanagaraj | Portfolio', 'Selected projects and work by Mithuneesh Kanagaraj.'],
  '/about': ['About | Mithuneesh Kanagaraj', 'Background, education, and the principles behind my work.'],
  '/skills': ['Skills | Mithuneesh Kanagaraj', 'Technical skills and areas I am actively developing.'],
  '/experience': ['Experience | Mithuneesh Kanagaraj', 'Professional experience, roles, and contributions.'],
  '/performance': ['Performance | Mithuneesh Kanagaraj', 'Selected learning and development activity.'],
  '/certificates': ['Credentials | Mithuneesh Kanagaraj', 'Certifications, awards, and verified credentials.'],
  '/projects': ['Projects | Mithuneesh Kanagaraj', 'Selected software projects and detailed case studies.'],
};

export async function generateMetadata({ params }) {
  const { path = [] } = await params;
  const pathname = path.length ? `/${path.join('/')}` : '/';
  const content = await getPortfolioContent({ stega: false });
  const [title, description] = pageMetadata[pathname] || ['Portfolio | Mithuneesh Kanagaraj', 'Projects and professional work by Mithuneesh Kanagaraj.'];
  return {
    title: pathname === '/' ? (content.profile.siteTitle || title) : title,
    description: pathname === '/' ? (content.profile.siteDescription || description) : description,
    alternates: { canonical: pathname },
    openGraph: pathname === '/' && content.profile.shareImageUrl
      ? { images: [{ url: content.profile.shareImageUrl, alt: content.profile.name }] }
      : undefined,
  };
}

export default async function PortfolioPage() {
  const content = await getPortfolioContent();
  return <App content={content} />;
}
