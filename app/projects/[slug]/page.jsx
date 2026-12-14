import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { getProjectBySlug, getProjectSlugs } from '../../../src/lib/portfolioContent';

export const revalidate = 300;

export async function generateStaticParams() {
  return (await getProjectSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug, { stega: false });
  if (!project) return { title: 'Project not found' };
  return {
    title: project.seoTitle || `${project.title} | Projects by Mithuneesh`,
    description: project.seoDescription || project.tagline || project.summary || project.description,
    alternates: { canonical: `/projects/${project.slug || project.id}` },
    openGraph: {
      title: project.seoTitle || project.title,
      description: project.seoDescription || project.tagline || project.summary || project.description,
      images: project.image ? [{ url: project.image, alt: project.imageAlt || `${project.title} project preview` }] : [],
      type: 'article',
    },
  };
}

function TextBlocks({ value }) {
  return <PortableText value={value || []} components={{
    block: {
      normal: ({ children }) => <p className="text-lg leading-relaxed text-slate-600 dark:text-blue-200/80">{children}</p>,
      h2: ({ children }) => <h3 className="text-2xl font-bold text-slate-900 dark:text-blue-50">{children}</h3>,
      h3: ({ children }) => <h4 className="text-xl font-bold text-slate-900 dark:text-blue-50">{children}</h4>,
      blockquote: ({ children }) => <blockquote className="border-l-4 border-primary-blue pl-5 text-lg italic text-slate-500">{children}</blockquote>,
    },
    marks: {
      link: ({ children, value }) => <a href={value?.href} target="_blank" rel="noreferrer" className="font-semibold text-primary-blue underline">{children}</a>,
    },
    types: {
      image: ({ value }) => value.url ? <figure className="my-6"><img src={value.url} alt={value.alt || ''} className="w-full rounded-2xl" />{value.caption && <figcaption className="mt-2 text-sm text-slate-500">{value.caption}</figcaption>}</figure> : null,
    },
  }} />;
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const repositoryUrl = project.repositoryUrl || (project.repository ? `https://github.com/mithuneesh-k/${project.repository}` : null);
  const technologies = project.technologies || [];

  return (
    <main className="min-h-screen bg-white dark:bg-blue-950">
      <div className="container mx-auto max-w-6xl px-6 py-12 md:py-20">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-primary-blue transition-colors">
          <ArrowLeft className="h-4 w-4" /> All projects
        </Link>

        <header className="max-w-4xl pt-12 md:pt-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary-blue">{project.category || 'Project case study'}</p>
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 dark:text-blue-50 md:text-7xl">{project.title}</h1>
          {(project.tagline || project.summary || project.description) && (
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-500 dark:text-blue-300 md:text-2xl">
              {project.tagline || project.summary || project.description}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {repositoryUrl && <a className="btn-primary inline-flex items-center gap-2" href={repositoryUrl} target="_blank" rel="noreferrer">Source code <Github className="h-4 w-4" /></a>}
            {project.liveUrl && <a className="btn-secondary inline-flex items-center gap-2" href={project.liveUrl} target="_blank" rel="noreferrer">Live project <ArrowUpRight className="h-4 w-4" /></a>}
          </div>
        </header>

        {project.image && (
          <figure className="mt-12 overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-50 shadow-xl dark:border-blue-800 dark:bg-blue-900">
            <img src={project.image} alt={project.imageAlt || `${project.title} interface`} className="max-h-[620px] w-full object-cover object-top" />
          </figure>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
          <article className="space-y-12">
            {(project.overview?.length || project.description) && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-blue-50">Overview</h2>
                {project.overview?.length ? <TextBlocks value={project.overview} /> : <p className="text-lg leading-relaxed text-slate-600 dark:text-blue-200/80">{project.description}</p>}
              </section>
            )}
            {(project.sections || []).map((section, index) => (
              <section key={`${section.heading}-${index}`} className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-blue-50">{section.heading}</h2>
                <TextBlocks value={section.body} />
              </section>
            ))}
            {project.outcomes?.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-blue-50">Outcomes</h2>
                <ul className="list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-600 dark:text-blue-200/80">
                  {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
                </ul>
              </section>
            )}
            {project.gallery?.length > 0 && (
              <section className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-blue-50">Screenshots</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {project.gallery.map((item, index) => (
                    <figure key={`${item.url}-${index}`} className="overflow-hidden rounded-2xl border border-slate-100 dark:border-blue-800">
                      <img src={item.url} alt={item.alt} loading="lazy" className="w-full object-cover" />
                      {item.caption && <figcaption className="p-4 text-sm text-slate-500 dark:text-blue-300">{item.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="h-fit rounded-3xl border border-slate-100 bg-slate-50 p-6 dark:border-blue-800 dark:bg-blue-900/60">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Project details</h2>
            <dl className="mt-6 space-y-5">
              {project.role && <div><dt className="text-xs font-bold uppercase text-slate-400">Role</dt><dd className="mt-1 font-semibold text-slate-800 dark:text-blue-50">{project.role}</dd></div>}
              {project.team && <div><dt className="text-xs font-bold uppercase text-slate-400">Team</dt><dd className="mt-1 font-semibold text-slate-800 dark:text-blue-50">{project.team}</dd></div>}
              {project.timeline && <div><dt className="text-xs font-bold uppercase text-slate-400">Timeline</dt><dd className="mt-1 font-semibold text-slate-800 dark:text-blue-50">{project.timeline}</dd></div>}
              {project.status && <div><dt className="text-xs font-bold uppercase text-slate-400">Status</dt><dd className="mt-1 font-semibold text-slate-800 dark:text-blue-50">{project.status}</dd></div>}
            </dl>
            {technologies.length > 0 && <div className="mt-8"><h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Built with</h3><div className="mt-3 flex flex-wrap gap-2">{technologies.map((item) => <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600 dark:border-blue-700 dark:bg-blue-950 dark:text-blue-200">{item}</span>)}</div></div>}
          </aside>
        </div>

        <div className="mt-20 border-t border-slate-100 pt-8 dark:border-blue-800"><Link href="/projects" className="font-bold text-primary-blue hover:underline">← Browse more projects</Link></div>
      </div>
    </main>
  );
}
